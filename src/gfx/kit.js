// Конструктор моделей: складывает примитивы в одну геометрию с цветами вершин.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const col = new THREE.Color();
export class Kit {
  constructor() { this.l = { solid: [], glow: [], facade: [], glass: [], water: [] }; this.x = 0; this.y = 0; this.z = 0; this.a = 0; this.s = 1; }
  at(x, z, a = 0, s = 1, y = 0) { this.x = x; this.y = y; this.z = z; this.a = a; this.s = s; return this; }
  /** Вложенная деталь: свой поворот и масштаб внутри текущего места */
  sub(x, y, z, a, s, f) { const o = [this.x, this.z, this.a, this.s, this.y], c = Math.cos(o[2]), n = Math.sin(o[2]), k = o[3]; this.at(o[0] + (x * c + z * n) * k, o[1] + (z * c - x * n) * k, o[2] + a, k * s, o[4] + y * k); f(this); return this.at(...o); }
  add(g, c, x = 0, y = 0, z = 0, ry = 0, layer = 'solid', rx = 0, rz = 0, mul = 1) {
    g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); const e = new THREE.Euler(rx, ry, rz, 'YXZ'); g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(e), new THREE.Vector3(1, 1, 1)));
    g.applyMatrix4(new THREE.Matrix4().makeRotationY(this.a).scale(new THREE.Vector3(this.s, this.s, this.s)).setPosition(this.x, this.y, this.z));
    col.set(c); const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = col.r * mul; a[i * 3 + 1] = col.g * mul; a[i * 3 + 2] = col.b * mul; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); this.l[layer].push(g); return this; }
  box(w, h, d, x, y, z, c, ry = 0, layer) { return this.add(new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z, ry, layer); }
  cyl(rt, rb, h, x, y, z, c, n = 10, layer) { return this.add(new THREE.CylinderGeometry(rt, rb, h, n), c, x, y + h / 2, z, 0, layer); }
  pipe(r, len, x, y, z, c, ry = 0, n = 6) { return this.add(new THREE.CylinderGeometry(r, r, len, n), c, x, y, z, ry, 'solid', 0, Math.PI / 2); }
  ball(r, x, y, z, c, layer, d = 1) { return this.add(new THREE.IcosahedronGeometry(r, d), c, x, y, z, 0, layer); }
  dome(r, x, y, z, c, n = 14, k = 1, layer) { const g = new THREE.SphereGeometry(r, n, 6, 0, Math.PI * 2, 0, Math.PI / 2); g.scale(1, k, 1); return this.add(g, c, x, y, z, 0, layer); }
  lathe(pts, x, y, z, c, n = 18) { return this.add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n), c, x, y, z); }
  roof(w, h, d, x, y, z, c, ry = 0) { const g = new THREE.BufferGeometry(), a = w / 2, b = d / 2; const v = [[-a, 0, b], [a, 0, b], [0, h, b], [a, 0, -b], [-a, 0, -b], [0, h, -b], [a, 0, b], [a, 0, -b], [0, h, -b], [a, 0, b], [0, h, -b], [0, h, b], [-a, 0, -b], [-a, 0, b], [0, h, b], [-a, 0, -b], [0, h, b], [0, h, -b]].flat(); g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return this.add(g, c, x, y, z, ry); }
  lamp(w, h, d, x, y, z, c, m = 2, ry = 0) { return this.add(new THREE.BoxGeometry(w, h, d), c, x, y + h / 2, z, ry, 'glow', 0, 0, m); }
  /** Полосатая труба */
  stack(r, h, x, z, a = '#C9543B', b = '#EDE8DC', n = 5, y = 0) { for (let i = 0; i < n; i++) { const k0 = 1 - i / n * .3, k1 = 1 - (i + 1) / n * .3; this.cyl(r * k1, r * k0, h / n, x, y + h * i / n, z, i % 2 ? a : b, 12); } this.lamp(.05, .05, .05, x + r * .7, y + h, z, '#ff3b1f', 3); return this; }
  tower(r, h, x, z, c) { return this.lathe([[r, 0], [r * .83, h * .25], [r * .68, h * .55], [r * .64, h * .75], [r * .7, h], [r * .64, h], [r * .58, h * .75]], x, 0, z, c, 22); }
  build(mats) { const g = new THREE.Group(); for (const k in this.l) { if (!this.l[k].length) continue; const m = new THREE.Mesh(mergeGeometries(this.l[k]), mats[k]); if (k !== 'glow') { m.castShadow = k !== 'water'; m.receiveShadow = true; } m.name = k; g.add(m); } return g; }
}
