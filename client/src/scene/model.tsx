import { useMemo } from 'react'
import { Clone, useGLTF } from '@react-three/drei'
import type { ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'

type ModelProps = {
  url: string
  onLoaded?: (scene: THREE.Group) => void
} & Omit<ThreeElements['group'], 'ref'>

export default function Model({ url, onLoaded, ...props }: ModelProps) {
  const { scene } = useGLTF(url)

  // Set shadow flags BEFORE Clone copies the scene,
  // otherwise the clones won't cast or receive shadows.
  useMemo(() => {
    scene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true
        obj.receiveShadow = true
      }
    })
    onLoaded?.(scene)
  }, [scene, onLoaded])

  return <Clone object={scene} {...props} />
}