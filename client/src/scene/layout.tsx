export type Vec3 = [number, number, number]

export type Placement = {
  position: Vec3
  rotation?: Vec3
  scale?: number
}

type Layout = {
  chair: Placement
  avatar: Placement
  f1: Placement
  rack: Placement
  kettlebells: Vec3[]
}

export const layout: Layout = {
  chair: { position: [0, 0.85, 1.6], scale: 0.05 },
  avatar: { position: [0, -0.2, 1.85] },
  f1: { position: [-3, 0.12, -0.5], rotation: [0, 0.52, 0], scale: 1.2 },
  rack: { position: [3.55, 0, -0.9] },
  kettlebells: [[3.5, 0, 0.55]],
}