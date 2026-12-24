// Шум из одной маленькой текстуры: быстрее, чем считать его на каждом пикселе.
import * as THREE from 'three';
import { mulberry } from '../core/land.js';
const N = 256, d = new Uint8Array(N * N * 4), r = mulberry(77); for (let i = 0; i < N * N; i++) d[i * 4] = r() * 256;
/** В зелёном канале лежит следующий слой, поэтому одна выборка даёт объёмный шум */
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const k = (y * N + x) * 4; d[k + 1] = d[(((y + 239) % N) * N + (x + 37) % N) * 4]; d[k + 3] = 255; }
export const noiseTex = new THREE.DataTexture(d, N, N); noiseTex.wrapS = noiseTex.wrapT = THREE.RepeatWrapping; noiseTex.magFilter = noiseTex.minFilter = THREE.LinearFilter; noiseTex.needsUpdate = true;
export const uNz = { value: noiseTex };
export const NOISE = `uniform sampler2D uNz; float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return textureLod(uNz,(i+f+.5)/${N}.,0.).r;}
float fb(vec2 p){return vn(p)*.5+vn(p*2.1+7.)*.27+vn(p*4.3+3.)*.15+vn(p*8.7)*.08;}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec2 r=textureLod(uNz,(i.xy+vec2(37.,239.)*i.z+f.xy+.5)/${N}.,0.).rg;return mix(r.x,r.y,f.z);}`;
