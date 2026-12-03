import { Suspense, useCallback, useEffect, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, PerspectiveCamera, useProgress } from '@react-three/drei'
import * as THREE from 'three'
import Model from './model'
import Room from './room'
import { layout as L } from './layout'

function CameraRig({ progress, mode }: { progress: number; mode: 'room' | 'os' }) {
  const { camera } = useThree()
  const position = useRef(new THREE.Vector3())
  const target = useRef(new THREE.Vector3())

  const positions = [
    new THREE.Vector3(0.5, 2.2, 8.5),
    new THREE.Vector3(-3.4, 1.8, 6.4),
    new THREE.Vector3(-4.2, 1.45, 1.8),
    new THREE.Vector3(3.9, 1.6, 2.2),
    new THREE.Vector3(2.8, 2.1, 4.5),
    new THREE.Vector3(0, 1.05, 2.95),
  ]
  const targets = [
    new THREE.Vector3(0, 1, 0.5),
    new THREE.Vector3(-2.7, 0.8, -0.2),
    new THREE.Vector3(-3.5, 1.05, -0.7),
    new THREE.Vector3(3.2, 1.1, -0.8),
    new THREE.Vector3(2.8, 1.3, -1.55),
    new THREE.Vector3(0, 1.05, 2.2),
  ]

  const keyframes = [0, 0.2, 0.4, 0.58, 0.72, 1]

  useEffect(() => {
    position.current.setFromMatrixPosition(camera.matrixWorld)
  }, [camera])

  useFrame((_, delta) => {
    const clampedProgress = THREE.MathUtils.clamp(progress, 0, 1)
    const nextKeyframe = keyframes.findIndex((keyframe) => clampedProgress <= keyframe)
    const index = Math.max(0, nextKeyframe - 1)
    const duration = keyframes[index + 1] - keyframes[index]
    const amount = (clampedProgress - keyframes[index]) / duration
    const eased = amount * amount * (3 - 2 * amount)

    let desiredPosition = positions[index].clone().lerp(positions[index + 1], eased)
    let desiredTarget = targets[index].clone().lerp(targets[index + 1], eased)

    if (mode === 'os') {
      desiredPosition = new THREE.Vector3(0, 1.08, 2.62)
      desiredTarget = new THREE.Vector3(0, 1.02, 2.2)
    }

    const damping = 1 - Math.pow(0.001, Math.min(delta, 0.05))
    position.current.lerp(desiredPosition, damping)
    target.current.lerp(desiredTarget, damping)
    camera.position.copy(position.current)
    camera.lookAt(target.current)
  })

  return null
}

function AssetProgress({ onLoaded }: { onLoaded: () => void }) {
  const { active, progress } = useProgress()
  useEffect(() => {
    if (!active && progress >= 100) onLoaded()
  }, [active, onLoaded, progress])
  return null
}

export default function Experience({
  progress,
  mode,
  onLoaded,
  night: _night,
}: {
  progress: number
  mode: 'room' | 'os'
  night: boolean
  onLoaded?: () => void
}) {
  const poseAvatar = useCallback((scene: THREE.Group) => {
    const bone = (name: string) => {
      const object = scene.getObjectByName(name)
      if (!(object instanceof THREE.Bone)) {
        throw new Error(`Avatar rig is missing the ${name} bone`)
      }
      return object
    }
    const aimBone = (name: string, childName: string, direction: THREE.Vector3) => {
      const current = bone(name)
      const child = bone(childName)
      if (!current.parent) {
        throw new Error(`Avatar rig bone ${name} has no parent`)
      }

      scene.updateMatrixWorld(true)
      const parentRotation = new THREE.Quaternion()
      current.parent.getWorldQuaternion(parentRotation)
      const localDirection = child.position.clone().normalize().applyQuaternion(current.quaternion)
      const parentDirection = direction.clone().applyQuaternion(parentRotation.invert()).normalize()
      const correction = new THREE.Quaternion().setFromUnitVectors(localDirection, parentDirection)
      current.quaternion.premultiply(correction)
    }

    aimBone('LeftUpLeg', 'LeftLeg', new THREE.Vector3(0, 0, 1))
    aimBone('RightUpLeg', 'RightLeg', new THREE.Vector3(0, 0, 1))
    aimBone('LeftLeg', 'LeftFoot', new THREE.Vector3(0, -1, 0))
    aimBone('RightLeg', 'RightFoot', new THREE.Vector3(0, -1, 0))
    aimBone('LeftFoot', 'LeftToeBase', new THREE.Vector3(0, 0, 1))
    aimBone('RightFoot', 'RightToeBase', new THREE.Vector3(0, 0, 1))
    aimBone('LeftArm', 'LeftForeArm', new THREE.Vector3(0.25, -0.5, 0.75))
    aimBone('RightArm', 'RightForeArm', new THREE.Vector3(-0.25, -0.5, 0.75))
    aimBone('LeftForeArm', 'LeftHand', new THREE.Vector3(-0.45, -0.6, 0.65))
    aimBone('RightForeArm', 'RightHand', new THREE.Vector3(0.45, -0.6, 0.65))
    aimBone('LeftHand', 'LeftHandMiddle1', new THREE.Vector3(0, -0.2, 1))
    aimBone('RightHand', 'RightHandMiddle1', new THREE.Vector3(0, -0.2, 1))
  }, [])

  return (
    <Canvas shadows dpr={[1, 2]}>
      <PerspectiveCamera
        makeDefault
        fov={45}
        position={[0.5, 2.2, 8.5]}
        onUpdate={(camera) => camera.lookAt(0, 1, 0.5)}
      />
      <CameraRig progress={progress} mode={mode} />
      {onLoaded && <AssetProgress onLoaded={onLoaded} />}
      <color attach="background" args={['#0b0d12']} />

      {/* lighting */}
      <ambientLight intensity={0.35} />
      <directionalLight
        position={[4, 6, 3]}
        intensity={1.2}
        castShadow
        shadow-mapSize={[2048, 2048]}
      />
      {/* F1 spotlight */}
      <spotLight position={[-3, 4, 1]} angle={0.5} penumbra={0.8} intensity={60} castShadow />

      <Suspense fallback={null}>
        <Room />
      </Suspense>

      <ContactShadows position={[0, 0.01, 0]} opacity={0.5} blur={2.5} scale={12} />

      <Suspense fallback={null}>
        <Model url="/models/gaming_chair.glb" {...L.chair} />
        <Model url="/models/me.glb" {...L.avatar} onLoaded={poseAvatar} />
        <Model url="/models/oracle_red_bull_f1_car_rb19_2023.glb" {...L.f1} />
        <Model url="/models/dumbell_rack.glb" {...L.rack} />

        {L.kettlebells.map((p, i) => (
          <Model key={i} url="/models/weights.glb" position={p} scale={0.15} />
        ))}
      </Suspense>

      <Suspense fallback={null}>
        <Environment preset="apartment" environmentIntensity={0.3} />
      </Suspense>
    </Canvas>
  )
}