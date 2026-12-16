import * as THREE from 'three'
import { bisectSolidGeometry } from './meshSlicer'

// Keep the original shared primitives intact. Only temporary cut surfaces own geometry.
export function splitBear(root: THREE.Group, worldPlane: THREE.Plane) {
  const plane = worldPlane.clone().applyMatrix4(root.matrixWorld.clone().invert())
  const halves = [new THREE.Group(), new THREE.Group()]
  const originals = [...root.children]
  const owned: THREE.BufferGeometry[] = []
  for (const part of originals) {
    if (!(part instanceof THREE.Mesh)) continue
    const local = plane.clone().applyMatrix4(part.matrix.clone().invert())
    const result = bisectSolidGeometry(part.geometry, local.normal, local.coplanarPoint(new THREE.Vector3()))
    if (!result) {
      halves[plane.distanceToPoint(part.position) >= 0 ? 0 : 1].add(part.clone())
      continue
    }
    const { posGeo, negGeo, posDelta, negDelta } = result
    owned.push(posGeo, negGeo)
    for (const side of [0, 1]) {
      const mesh = new THREE.Mesh(side ? negGeo : posGeo, part.material)
      mesh.position.copy(side ? negDelta : posDelta).applyMatrix4(part.matrix)
      mesh.quaternion.copy(part.quaternion)
      mesh.scale.copy(part.scale)
      halves[side].add(mesh)
    }
  }
  if (!owned.length) return null
  root.clear().add(...halves)
  let age = 0
  const direction = plane.normal
  return {
    advance(dt: number) {
      age += dt
      // Quick separation, a short pause, then ease both pieces back into place.
      const gap = 0.125 * (1 - Math.exp(-age * 24)) * (1 - THREE.MathUtils.smoothstep(age, 1.05, 1.52))
      for (let i = 0; i < 2; i++) {
        const offset = i ? -gap : gap
        halves[i].position.copy(direction).multiplyScalar(offset)
        halves[i].position.y += Math.abs(direction.y) * gap
      }
      return age >= 1.52
    },
    restore() {
      root.clear().add(...originals)
      owned.forEach(geo => geo.dispose())
    },
  }
}
