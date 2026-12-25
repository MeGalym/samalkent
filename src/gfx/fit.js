// Где можно строить: кружки на земле в режиме стройки. Один инстансинг на всю карту.
import * as THREE from 'three'; import { H } from '../core/land.js';
export class FitDots {
  constructor(scene, max = 2600) { this.max = max; const g = new THREE.CircleGeometry(.62, 14); g.rotateX(-Math.PI / 2); this.m = new THREE.InstancedMesh(g, new THREE.MeshBasicMaterial({ transparent: true, opacity: .72, depthWrite: false, toneMapped: false, fog: false }), max); this.m.count = 0; this.m.visible = false; this.m.frustumCulled = false; this.m.renderOrder = 3; this.o = new THREE.Object3D(); this.c = new THREE.Color(); this.a = new THREE.Color('#9FD9E8'); this.b = new THREE.Color('#0BB7C6'); scene.add(this.m); }
  clear() { this.m.count = 0; this.m.visible = false; }
  /** q от 0 до 1: чем лучше место, тем крупнее и ярче кружок */
  add(x, z, q, y) { const i = this.m.count; if (i >= this.max) return; this.o.position.set(x, (y ?? H(x, z)) + .16, z); this.o.scale.setScalar(.55 + q * .6); this.o.updateMatrix(); this.m.setMatrixAt(i, this.o.matrix); this.m.setColorAt(i, this.c.lerpColors(this.a, this.b, q)); this.m.count = i + 1; this.m.visible = true; this.m.instanceMatrix.needsUpdate = true; this.m.instanceColor.needsUpdate = true; }
}
