import { useLayoutEffect } from 'react'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import Model from './model'

function SquatRack() {
  const steel = <meshStandardMaterial color="#343943" metalness={0.75} roughness={0.32} />
  const plate = <meshStandardMaterial color="#17191d" metalness={0.4} roughness={0.5} />

  return (
    <group position={[2.05, 0, -1.75]}>
      {[-0.65, 0.65].flatMap((x) =>
        [-0.35, 0.35].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 1.05, z]} castShadow receiveShadow>
            <boxGeometry args={[0.07, 2.1, 0.07]} />
            {steel}
          </mesh>
        )),
      )}
      {[-0.35, 0.35].map((z) => (
        <mesh key={z} position={[0, 0.12, z]} castShadow>
          <boxGeometry args={[1.37, 0.08, 0.07]} />
          {steel}
        </mesh>
      ))}
      <mesh position={[0, 1.45, 0.38]} rotation-z={Math.PI / 2} castShadow>
        <cylinderGeometry args={[0.025, 0.025, 1.95, 16]} />
        {steel}
      </mesh>
      {[-0.72, 0.72].map((x) => (
        <mesh key={x} position={[x, 1.45, 0.38]} rotation-z={Math.PI / 2} castShadow>
          <cylinderGeometry args={[0.18, 0.18, 0.08, 24]} />
          {plate}
        </mesh>
      ))}
    </group>
  )
}

function Desk() {
  const frame = <meshStandardMaterial color="#343943" metalness={0.45} roughness={0.4} />

  return (
    <group position={[0, 0, 2.2]}>
      <mesh position={[0, 0.82, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.08, 0.72]} />
        <meshStandardMaterial color="#74533b" roughness={0.62} />
      </mesh>
      {[-0.65, 0.65].flatMap((x) =>
        [-0.29, 0.29].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, 0.39, z]} castShadow receiveShadow>
            <boxGeometry args={[0.06, 0.78, 0.06]} />
            {frame}
          </mesh>
        )),
      )}
    </group>
  )
}

function Plant() {
  const leaves = Array.from({ length: 8 }, (_, index) => {
    const angle = (index / 8) * Math.PI * 2
    const height = 0.68 + (index % 3) * 0.09
    const radius = 0.09 + (index % 2) * 0.05

    return (
      <mesh
        key={index}
        position={[Math.cos(angle) * radius, height, Math.sin(angle) * radius]}
        rotation={[0, angle, index % 2 === 0 ? -0.55 : 0.55]}
        scale={[0.1, 0.28, 0.045]}
        castShadow
      >
        <sphereGeometry args={[1, 12, 8]} />
        <meshStandardMaterial color={index % 2 === 0 ? '#3d754b' : '#568a52'} roughness={0.75} />
      </mesh>
    )
  })

  return (
    <group position={[2, 0, 2.35]}>
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.16, 0.36, 24]} />
        <meshStandardMaterial color="#a95f43" roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.22, 0.2, 0.06, 24]} />
        <meshStandardMaterial color="#bb7656" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.395, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.02, 24]} />
        <meshStandardMaterial color="#43392d" roughness={1} />
      </mesh>
      <mesh position={[0, 0.68, 0]} castShadow>
        <cylinderGeometry args={[0.015, 0.025, 0.55, 8]} />
        <meshStandardMaterial color="#426b3e" roughness={0.8} />
      </mesh>
      {leaves}
    </group>
  )
}

function Ceiling() {
  const lights = [-2.8, 0, 2.8].flatMap((x) =>
    [-1.5, 1.5].map((z) => [x, z] as const),
  )

  return (
    <group>
      <mesh position={[0, 3.49, 0]} rotation-x={Math.PI / 2}>
        <planeGeometry args={[9, 7]} />
        <meshStandardMaterial color="#293238" roughness={0.9} />
      </mesh>
      {[
        { position: [0, 3.42, -3.4] as [number, number, number], size: [9, 0.1, 0.12] as [number, number, number] },
        { position: [0, 3.42, 3.4] as [number, number, number], size: [9, 0.1, 0.12] as [number, number, number] },
        { position: [-4.4, 3.42, 0] as [number, number, number], size: [0.12, 0.1, 7] as [number, number, number] },
        { position: [4.4, 3.42, 0] as [number, number, number], size: [0.12, 0.1, 7] as [number, number, number] },
      ].map(({ position, size }) => (
        <mesh key={position.join(',')} position={position}>
          <boxGeometry args={size} />
          <meshStandardMaterial color="#8c7358" roughness={0.65} />
        </mesh>
      ))}
      {lights.map(([x, z]) => (
        <group key={`${x}-${z}`}>
          <mesh position={[x, 3.43, z]}>
            <boxGeometry args={[0.9, 0.035, 0.42]} />
            <meshStandardMaterial
              color="#f0dfc0"
              emissive="#e8bd7c"
              emissiveIntensity={1.5}
              roughness={0.35}
            />
          </mesh>
          <pointLight position={[x, 3.24, z]} intensity={4} color="#ffe1b5" distance={7} decay={2} />
        </group>
      ))}
    </group>
  )
}

export default function Room() {
  // free wood textures: polyhaven.com
  const [map, rough] = useTexture(['/textures/wood_diff.jpg', '/textures/wood_rough.jpeg'])

  useLayoutEffect(() => {
    ;[map, rough].forEach((t) => {
      t.wrapS = t.wrapT = THREE.RepeatWrapping
      t.repeat.set(4, 6)
      t.needsUpdate = true
    })
    map.colorSpace = THREE.SRGBColorSpace
  }, [map, rough])

  return (
    <group>
      {/* floor */}
      <mesh position={[0, 0, 3.5]} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[9, 14]} />
        <meshStandardMaterial map={map} roughnessMap={rough} />
      </mesh>

      {/* back wall */}
      <mesh position={[0, 1.75, -3]} receiveShadow>
        <planeGeometry args={[9, 3.5]} />
        <meshStandardMaterial color="#35484b" roughness={0.9} />
      </mesh>

      {/* left wall */}
      <mesh position={[-4.5, 1.75, 0]} rotation-y={Math.PI / 2} receiveShadow>
        <planeGeometry args={[7, 3.5]} />
        <meshStandardMaterial color="#35484b" roughness={0.9} />
      </mesh>

      {/* right wall */}
      <mesh position={[4.5, 1.75, 0]} rotation-y={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[7, 3.5]} />
        <meshStandardMaterial color="#35484b" roughness={0.9} />
      </mesh>

      <Ceiling />

      {/* wall sconces */}
      {[-1.4, 1.4].map((x) => (
        <group key={x} position={[x, 2.15, -2.9]}>
          <mesh>
            <boxGeometry args={[0.16, 0.3, 0.08]} />
            <meshStandardMaterial color="#343943" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0, 0.05]}>
            <boxGeometry args={[0.1, 0.2, 0.025]} />
            <meshStandardMaterial color="#f5d8a2" emissive="#ffbd70" emissiveIntensity={1.5} />
          </mesh>
          <pointLight position={[0, 0, 0.22]} intensity={2.5} color="#ffc77e" distance={3.5} decay={2} />
        </group>
      ))}

      {/* window */}
      <group position={[-2.8, 2.35, -2.94]}>
        <mesh>
          <planeGeometry args={[1.55, 1.05]} />
          <meshStandardMaterial color="#567f9c" emissive="#172d3a" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[0.05, 1.05]} />
          <meshStandardMaterial color="#2a303a" />
        </mesh>
        {[-0.8, 0.8].map((x) => (
          <mesh key={x} position={[x, 0, 0.04]}>
            <boxGeometry args={[0.07, 1.15, 0.07]} />
            <meshStandardMaterial color="#343943" />
          </mesh>
        ))}
        {[-0.55, 0.55].map((y) => (
          <mesh key={y} position={[0, y, 0.04]}>
            <boxGeometry args={[1.65, 0.07, 0.07]} />
            <meshStandardMaterial color="#343943" />
          </mesh>
        ))}
      </group>

      {/* medal rack */}
      <group position={[3.25, 2.55, -2.93]}>
        <mesh>
          <boxGeometry args={[1.05, 0.055, 0.08]} />
          <meshStandardMaterial color="#8f7547" metalness={0.7} roughness={0.35} />
        </mesh>
        {[-0.32, 0, 0.32].map((x, i) => (
          <group key={x} position={[x, -0.24, 0.02]}>
            <mesh position={[0, 0.13, 0]}>
              <boxGeometry args={[0.1, 0.24, 0.025]} />
              <meshStandardMaterial color={i === 1 ? '#9a3940' : '#38537b'} />
            </mesh>
            <mesh rotation-x={Math.PI / 2}>
              <cylinderGeometry args={[0.11, 0.11, 0.045, 24]} />
              <meshStandardMaterial color={i === 1 ? '#c7a64d' : '#b9bdc2'} metalness={0.75} roughness={0.25} />
            </mesh>
          </group>
        ))}
      </group>

      {/* rug under the desk and chair */}
      <mesh position={[0, 0.015, 2]} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[3.4, 2.8]} />
        <meshStandardMaterial color="#34333a" roughness={0.95} />
      </mesh>

      <Model
        url="/models/macbook.glb"
        position={[0, 0.86, 2.2]}
        rotation={[0, Math.PI, 0]}
        scale={1.35}
      />
      <Desk />
      <Plant />
      <SquatRack />

      {/* plyo box */}
      <mesh position={[3.8, 0.3, 0.85]} castShadow receiveShadow>
        <boxGeometry args={[0.75, 0.6, 0.6]} />
        <meshStandardMaterial color="#b9825a" roughness={0.8} />
      </mesh>

      {/* yoga ball */}
      <mesh position={[1.8, 0.35, 0.1]} castShadow>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial color="#5b7cfa" roughness={0.5} />
      </mesh>
    </group>
  )
}