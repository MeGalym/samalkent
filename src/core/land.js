// Долина Самалкента: рельеф, река, озеро, площадки. Чистая математика, без графики.
export const X0 = -64, X1 = 170, Z0 = -54, Z1 = 98, W = X1 - X0, D = Z1 - Z0, CX = (X0 + X1) / 2, CZ = (Z0 + Z1) / 2;
export const inMap = (x, z, e = 0) => x > X0 + e && x < X1 - e && z > Z0 + e && z < Z1 - e;
export function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const mix = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

const P = new Uint8Array(512); { const r = mulberry(2027); const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = r() * (i + 1) | 0; [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
const G = [[1, 0], [-1, 0], [0, 1], [0, -1], [.707, .707], [-.707, .707], [.707, -.707], [-.707, -.707]];
export function noise(x, y) { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi, X = xi & 255, Y = yi & 255; const g = (h, a, b) => { const v = G[h & 7]; return v[0] * a + v[1] * b; };
  const u = xf * xf * xf * (xf * (xf * 6 - 15) + 10), v = yf * yf * yf * (yf * (yf * 6 - 15) + 10), a = P[X] + Y, b = P[X + 1] + Y;
  return mix(mix(g(P[a], xf, yf), g(P[b], xf - 1, yf), u), mix(g(P[a + 1], xf, yf - 1), g(P[b + 1], xf - 1, yf - 1), u), v) * 1.5; }
export function fbm(x, y, o = 4) { let s = 0, a = .5, f = 1; for (let i = 0; i < o; i++) { s += a * noise(x * f + i * 17.3, y * f - i * 9.1); a *= .5; f *= 2.03; } return s; }
function ridged(x, y, o = 5) { let s = 0, a = .55, f = 1, w = 1; for (let i = 0; i < o; i++) { let n = 1 - Math.abs(noise(x * f + i * 31, y * f + i * 13)); n *= n; s += n * a * w; w = clamp(n * 1.6); a *= .5; f *= 2.1; } return s; }

export const CITY = { x: -5, z: 4, r: 15, rot: .14 };
/** Потребители и большие объекты долины */
export const PLACES = {
  gres:  { x: 25,  z: 13,  r: 6,   name: 'ГРЭС «Самал»' },
  bulut: { x: 23,  z: -4,  r: 4.6, name: 'Bulut' },
  mine:  { x: 50,  z: 4,   r: 5,   name: 'Рудник «Кен-Тау»' },
  tulip: { x: -28, z: 21,  r: 4.6, name: 'Теплицы «Қызғалдақ»' },
  port:  { x: -44.5, z: 13, r: 4.2, name: 'Порт «Айдын»' },
  temir: { x: 45,  z: 23,  r: 5.6, name: 'Завод «Темір»' },
  hash:  { x: 7,   z: 31,  r: 3.2, name: '«Хэш-орда»' },
  h2:    { x: -38, z: 32,  r: 4.8, name: '«Жасыл водород»' },
  gate:  { x: 58,  z: -33, r: 3,   name: 'Граничная подстанция' },
  cement:{ x: 66,  z: 36,  r: 4.8, name: 'Цементный завод «Тас»' },
  cars:  { x: 20,  z: 53,  r: 5.4, name: '«Тұлпар Моторс»' },
  desal: { x: -45, z: -4,  r: 4,   name: 'Опреснитель «Тұщы су»' },
  alem:  { x: 82,  z: 26,  r: 6,   name: 'Дата-центр «Әлем ИИ»' },
  copper:{ x: 93,  z: -6,  r: 5.2, name: 'Рудник «Ақбастау»' },
};
/** Живые места долины: сюда ездит джип. city: стоит внутри города; hid: пока не съездили, на карте вопрос */
export const SPOTS = {
  exch:    { x: -1.5,  z: 6.5,  r: 0,   name: 'Биржа', city: 1 },
  hall:    { x: -8.5,  z: 3,    r: 0,   name: 'Акимат', city: 1 },
  bazaar:  { x: -21.5, z: 29,   r: 2.6, name: 'Көк базар' },
  uni:     { x: -26,   z: -.5,  r: 2.8, name: 'Энергоинститут' },
  yard:    { x: 7,     z: 17.5, r: 2.4, name: 'Ремонтная база' },
  aul:     { x: -29,   z: 47.5, r: 3.4, name: 'Аул Ақбұлақ' },
  meteo:   { x: 8.5,   z: -34,  r: 2.2, name: 'Метеостанция' },
  resort:  { x: 47.5,  z: -39.5, r: 3,  name: 'Курорт «Аққар»', top: 17 },
  springs: { x: 9,     z: -21,  r: 2.6, name: 'Горячие источники', hid: 1 },
  salt:    { x: 69,    z: 58,   r: 3.6, name: 'Солёное озеро', hid: 1 },
  geo:     { x: 92,    z: -24.5, r: 2.8, name: 'База геологов', hid: 1 },
  petro:   { x: 69.5,  z: -37,  r: 2.4, name: 'Петроглифы', hid: 1, top: 21 },
  aero:    { x: 36,    z: 52,   r: 4,   name: 'Аэродром «Дала»' },
  caravan: { x: 62.5,  z: 10.5, r: 2.8, name: 'Караван-сарай' },
  light:   { x: -48,   z: 24.5, r: 2,   name: 'Маяк' },
  hippo:   { x: -12.5, z: 42,   r: 3.4, name: 'Ипподром' },
  canyon:  { x: 86,    z: 44,   r: 3,   name: 'Красный каньон', hid: 1 },
  fish:    { x: -46,   z: -24,  r: 2.4, name: 'Рыбацкий посёлок' },
};
/** Площадки под проекты. cf: какую долю года станция в среднем работает на полную мощность. */
export const SITES = {
  w1: { x: -27, z: -26, t: 'wind', cf: .43, name: 'Ворота ветров' }, w2: { x: -13, z: -29, t: 'wind', cf: .40, name: 'Северный гребень' }, w3: { x: -40, z: -14, t: 'wind', cf: .38, name: 'Мыс Аққу' }, w4: { x: 54, z: -13, t: 'wind', cf: .39, name: 'Восточный перевал' }, w5: { x: 34, z: 39, t: 'wind', cf: .34, name: 'Жёлтые сопки' }, w6: { x: -39, z: -33, t: 'wind', cf: .42, name: 'Каменный лог' }, w7: { x: 55, z: 39, t: 'wind', cf: .34, name: 'Ковыльная' }, w8: { x: 40, z: -8, t: 'wind', cf: .37, name: 'Сокол-тау' },
  s1: { x: -11, z: 29, t: 'solar', cf: .20, name: 'Тасты' }, s2: { x: 20, z: 41, t: 'solar', cf: .225, name: 'Қызыл-Құм' }, s3: { x: -3, z: 41, t: 'solar', cf: .215, name: 'Солончак' }, s4: { x: -22, z: 40, t: 'solar', cf: .21, name: 'Старый аэродром' }, s5: { x: 35, z: 7, t: 'solar', cf: .20, name: 'Полигон' }, s6: { x: 31, z: 26, t: 'solar', cf: .215, name: 'Верблюжья балка' }, s7: { x: -27, z: -12, t: 'solar', cf: .185, name: 'Бахчи' }, s8: { x: 18, z: 25, t: 'solar', cf: .21, name: 'Сухое русло' }, s9: { x: 46, z: 41, t: 'solar', cf: .22, name: 'Белый такыр' }, s10: { x: -53, z: 41, t: 'solar', cf: .205, name: 'Камышовый край' },
  g1: { x: -27, z: 9, t: 'ccgt', cf: .74, name: 'Западная промзона' }, g2: { x: 14, z: 17, t: 'ccgt', cf: .74, name: 'Заречная' }, g3: { x: -34, z: 1, t: 'ccgt', cf: .74, name: 'Старая нефтебаза' }, g4: { x: 33, z: -4, t: 'ccgt', cf: .74, name: 'Разъезд 41' }, g5: { x: 34, z: 13, t: 'gres', cf: .74, name: 'ГРЭС «Самал»' },
  w9: { x: 74, z: -14, t: 'wind', cf: .42, name: 'Буранды' }, w10: { x: 99, z: 12, t: 'wind', cf: .40, name: 'Шығыс желі' }, w11: { x: 80, z: 54, t: 'wind', cf: .36, name: 'Қоңыр жота' }, w12: { x: -36, z: -46, t: 'wind', cf: .44, name: 'Перевал Қарлы' },
  s11: { x: 58, z: 53, t: 'solar', cf: .23, name: 'Күнгей' }, s12: { x: 97, z: 45, t: 'solar', cf: .23, name: 'Алтын такыр' }, s13: { x: -2, z: 59, t: 'solar', cf: .225, name: 'Ащысай' }, s14: { x: -36, z: 55, t: 'solar', cf: .22, name: 'Боз дала' }, s15: { x: 74, z: 8, t: 'solar', cf: .205, name: 'Приозёрная' },
  g6: { x: 57, z: 32, t: 'ccgt', cf: .74, name: 'Восточная промзона' }, g7: { x: -15, z: 50, t: 'ccgt', cf: .74, name: 'Степная компрессорная' }, b4: { x: 73, z: 31, t: 'bess', cf: .16, name: 'Узел Шығыс' }, b5: { x: 9, z: 47, t: 'bess', cf: .16, name: 'Узел Оңтүстік' },
  h1: { x: 30.5, z: -21.3, t: 'hydro', cf: .47, name: 'Сарысай' }, h2: { x: 20.2, z: -12.6, t: 'hydro', cf: .44, name: 'Каскад Тентек' },
  b1: { x: -21, z: -7, t: 'bess', cf: .16, name: 'Узел Северный' }, b2: { x: 13, z: -2, t: 'bess', cf: .16, name: 'Узел Восточный' }, b3: { x: -3, z: 27.5, t: 'bess', cf: .16, name: 'Узел Южный' },
  t1: { x: -20.5, z: 16.5, t: 'chp', cf: .62, name: 'ТЭЦ-2' }, t2: { x: 13, z: 9.5, t: 'chp', cf: .60, name: 'ТЭЦ-3' },
};
/** Месторождения: откуда в долине берётся топливо. pit: открытый карьер с уступами */
export const SRC = {
  gf1: { x: 36,  z: 82, r: 5,   f: 'gas',  name: 'Промысел «Қоңырат»' },
  gf2: { x: 150, z: 0,  r: 4.6, f: 'gas',  name: 'Промысел «Тереңсай»' },
  cp1: { x: 132, z: 22, r: 8,   f: 'coal', name: 'Разрез «Қарасай»', pit: 1 },
  cp2: { x: 118, z: 48, r: 5.6, f: 'coal', name: 'Разрез «Көмірлі»', pit: 1 },
  ur1: { x: 108, z: 84, r: 5.6, f: 'uran', name: 'Рудник «Сарысу»' },
};
/** Офисы: наш и трёх соперников, по порядку владельцев */
export const HQ = [{ x: -7.6, z: -18, r: 2.3 }, { x: 0, z: -16.4, r: 2.3 }, { x: 8, z: -13, r: 2.3 }, { x: -15, z: -16.2, r: 2.3 }];
/** Участки на продажу. r: размер, S 3.4, M 4.5, L 5.7 */
const lot = (x, z, r, name) => ({ x, z, r: { S: 3.4, M: 4.5, L: 5.7 }[r], s: r, name });
export const LOTS = {
  l1: lot(-19.6, -22.8, 'M', 'Батыс қыраты'), l2: lot(-38, -24, 'M', 'Желдімүйіс'), l3: lot(56, 22, 'S', 'Разъезд 52'), l4: lot(-16, 62, 'M', 'Ескі құдық'), l5: lot(-28, 32, 'S', 'Базарлы'), l6: lot(10, 38, 'S', 'Орталық'), l7: lot(60, -4, 'M', 'Тас қақпа'),
  l8: lot(98, 27.6, 'L', 'Қиылыс'), l9: lot(112, 23, 'M', 'Күндізді'), l10: lot(138, -6.4, 'L', 'Боранды'), l11: lot(130, 44.4, 'M', 'Станция Көмір'), l12: lot(144.2, 44, 'M', 'Солтүстік жағалау'), l13: lot(126.5, 59, 'M', 'Батыс айлақ'), l14: lot(131.5, 71, 'L', 'Оңтүстік айлақ'), l15: lot(159, 45, 'M', 'Шағыл'),
  l16: lot(104, 54, 'M', 'Сарыжазық'), l17: lot(77, 65, 'M', 'Қырат'), l18: lot(88, 81.5, 'L', 'Құмжота'), l19: lot(64, 67, 'L', 'Күнбағыс'), l20: lot(-4, 87, 'L', 'Аңызақ'), l21: lot(18, 73, 'L', 'Кең дала'), l22: lot(-40, 75, 'L', 'Теңіз шеті'), l23: lot(-51.5, 67, 'L', 'Алыс мүйіс'),
  l24: lot(146, 28.6, 'M', 'Қарасай-2'), l25: lot(138.6, 8.4, 'M', 'Газды'), l26: lot(126, 90, 'L', 'Шөл'), l27: lot(150, 73, 'L', 'Тұзкөл жағасы'), l28: lot(158, 25, 'L', 'Шығыс шеті'), l29: lot(102, 2.4, 'M', 'Көлбасы'), l30: lot(24, 89, 'M', 'Құмкент'),
};
/** Узлы опорной сети у города */
export const NODES = { cityE: { x: 10.5, z: 6.5, name: 'Восточная' }, cityS: { x: -1, z: 19.8, name: 'Южная' }, cityW: { x: -20.6, z: 10.5, name: 'Западная' }, cityN: { x: -11, z: -11.4, name: 'Северная' }, n1: { x: -21, z: -10.5, name: 'Узел Северный' }, n2: { x: 28.6, z: 3.6, name: 'Узел Восточный' }, n3: { x: 70, z: 27.5, name: 'Узел Шығыс' }, n4: { x: 7, z: 50.5, name: 'Узел Оңтүстік' }, n5: { x: 119, z: 27.5, name: 'Узел Дала' }, n6: { x: 49.5, z: 77.5, name: 'Узел Құмды' }, n7: { x: 137, z: 49.4, name: 'Узел Көл' } };
export const LAKE = { x: 38, z: -27.5, a: 8.5, b: 4.6, y: 6.6 }, LAKE2 = { x: 85, z: 12.5, a: 7.5, b: 4.4, y: 1.35 }, LAKE3 = { x: 147, z: 58, a: 15, b: 9, y: 1.2 }, LAKES = [LAKE, LAKE2, LAKE3];
const inOval = (L, x, z) => Math.hypot((x - L.x) / L.a, (z - L.z) / L.b);
export const RIVER = [[31, -22.4], [27, -18.5], [22, -14], [17, -10.5], [12, -7.5], [6, -2.8], [0, -.6], [-7, 1.4], [-14, 1.2], [-20, 4], [-28, 3.6], [-36, 7], [-43, 6], [-52, 7]];
export const PIPE = [[-23, 64], [-20, 48], [-17, 34], [-19, 23], [-24, 14], [-30, 6], [-36, 2]], PIPE2 = [[-19, 23], [2, 25], [14, 20], [24, 17], [31, 6], [33, -2]], PIPE3 = [[24, 17], [36, 19.5], [50, 29.5], [62, 29], [76, 21], [92, 21]], PIPE4 = [[-23, 64], [-17, 73], [-2, 79], [14, 81], [30, 80]], PIPE5 = [[92, 21], [106, 18.5], [116, 8], [130, 2], [145, 1]], PIPE6 = [[41, 82], [56, 84], [72, 78], [88, 73], [104, 66], [118, 62]], PIPES = [PIPE, PIPE2, PIPE3, PIPE4, PIPE5, PIPE6];
export const RAIL = [[170, 34], [156, 36.5], [142, 37.5], [128, 37], [116, 37], [106, 36], [94, 34], [80, 33], [73, 24], [64, 17], [52, 14.5], [40, 15.5], [31, 18.2], [22, 18.6], [12, 21.5], [0, 20.4], [-12, 22], [-20, 21.2], [-25.5, 15.5], [-32, 15.2], [-41, 17]];

const riverPts = (() => { const out = [], p = RIVER; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < 10; k++) { const t = k / 10, t2 = t * t, t3 = t2 * t, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3); out.push([f(0), f(1)]); } } out.push(p[p.length - 1]);
  let L = 0; out[0][2] = 0; for (let i = 1; i < out.length; i++) { L += Math.hypot(out[i][0] - out[i - 1][0], out[i][1] - out[i - 1][1]); out[i][2] = L; } for (const q of out) { const t = q[2] / L; q[3] = mix(5.6, .34, Math.pow(smooth(0, 1, Math.min(1, t * 2.6)), .7)); if (t > .8) q[3] = mix(.34, .02, smooth(.8, 1, t)); } return out; })();
export const RIVER_PATH = riverPts;
function polyDist(pts, x, z) { let best = 1e9, bi = 0, bt = 0; for (let i = 0; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dz = b[1] - a[1], t = clamp(((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz)), d = Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t); if (d < best) { best = d; bi = i; bt = t; } } return [best, bi, bt]; }
export const riverDist = (x, z) => polyDist(riverPts, x, z)[0];
export const cityDist = (x, z) => Math.hypot(x - CITY.x, z - CITY.z);
export const shoreX = z => -48.5 + 2.6 * Math.sin(z * .12 + .6) + 1.4 * Math.sin(z * .33 + 1) - 9 * smooth(24, 44, z) + 3 * smooth(-10, -40, z);
export function mountainMask(x, z) { const d = -z + (x > 60 ? 13.2 + (x - 60) * .06 : x * .22) + noise(x * .05 + 4, z * .05) * 9; let m = smooth(19, 44, d); m *= 1 - .92 * Math.exp(-((x + 27) ** 2) / 90) * smooth(-48, -30, z + 0); return m * smooth(-62, -44, x); }
function rawHeight(x0, z) { const x = x0; let h = 1.25 + fbm(x * .026 + 3, z * .026) * 1.7 + fbm(x * .1, z * .1, 3) * .3; h = Math.max(h, .75 + fbm(x * .05, z * .05, 2) * .2);
  h += smooth(26, 44, z) * smooth(20, 40, x) * (.9 + 1.5 * Math.abs(noise(x * .1, z * .1)));
  const m = mountainMask(x, z); h += Math.pow(m, 1.3) * (2.4 + 19 * ridged(x * .034 + 9, z * .034 + 2)); const e = smooth(44, 60, x + noise(z * .08, 3) * 5) * (1 - smooth(-6, 22, z)) * (1 - .86 * smooth(63, 74, x + noise(z * .1, 8) * 4) * smooth(-20, -8, z)); if (x > 62) h += smooth(38, 58, z) * smooth(62, 76, x) * (.5 + 1.9 * Math.abs(noise(x * .07, z * .07))); h += e * (1 + 4.4 * ridged(x * .06, z * .06 + 30, 4));
  // новые земли: на юге барханы и столовые горы, на востоке ровная степь. Внутри старых границ k = 0, там рельеф прежний
  const k = Math.max(smooth(106, 126, x) * smooth(-14, 4, z), smooth(64, 80, z)); if (k > 0) { const dn = smooth(70, 84, z) * (1 - smooth(96, 116, x)), a = Math.sin(z * .62 + x * .16 + noise(x * .09, z * .09) * 5), mesa = smooth(.42, .56, noise(x * .055 + 21, z * .055 - 7)) * smooth(66, 80, z) * (1 - smooth(120, 134, x)); h = mix(h, 1.7 + fbm(x * .04 + 5, z * .04) * 1.5 + dn * (.35 + .75 * a * a * a * a) + mesa * 3.6 + smooth(148, 168, x) * 1.6 * Math.abs(noise(x * .08, z * .08)), k * .92); } return h; }
const flats = [...Object.values(PLACES).map(s => ({ ...s })), ...Object.values(SPOTS).map(s => ({ ...s, t: 'spot' })), ...Object.values(SRC).filter(s => !s.pit).map(s => ({ ...s, t: 'src' })), ...HQ.map(s => ({ ...s, t: 'hq', name: '' })), ...Object.entries(LOTS).filter(([k]) => !['l1', 'l7', 'l10', 'l16'].includes(k)).map(([, s]) => ({ ...s, r: s.r * .82, t: 'lot' })), ...Object.values(SITES).map(s => ({ ...s, r: s.t === 'solar' ? 4.4 : s.t === 'wind' ? 2 : s.t === 'hydro' ? 0 : 3.2 }))].filter(s => s.r); for (const s of flats) s.h = Math.min(rawHeight(s.x, s.z), s.t === 'wind' ? 6 : s.t === 'spot' ? s.top ?? 14 : s.t === 'hq' ? 2.6 : 3.2); for (const s of flats) if (s.name.includes('Айдын')) s.h = .55;
export function heightAt(x, z) { let h = rawHeight(x, z); for (const s of flats) { const d = Math.hypot(x - s.x, z - s.z); if (d < s.r * 2) h = mix(s.h, h, smooth(s.r * .95, s.r * 2, d)); }
  for (const k of ['cp1', 'cp2']) { const s = SRC[k], d = Math.hypot(x - s.x, z - s.z); if (d < s.r * 1.75) { const top = 3.1; h = mix(top + .22 * noise(x * .3, z * .3), h, smooth(s.r * 1.02, s.r * 1.75, d)); if (d < s.r) { const f = (1 - d / s.r) * 4.7 + .16 * noise(x * .22 + 7, z * .22), q = Math.min(4, Math.floor(f) + smooth(0, .42, f - Math.floor(f))); h = Math.min(h, top - .64 * Math.max(0, q)); } } }
  const c = cityDist(x, z); if (c < 23) h = mix(1.05, h, smooth(15.5, 23, c));
  for (const L of LAKES) { const e = inOval(L, x, z); if (e < 1.9) { const rim = L.y + (L === LAKE ? .8 : .25); if (e > .95) h = mix(Math.max(h, rim), h, smooth(1.2, 1.9, e)); h = mix(L.y - 1.8, h, smooth(.72, 1.02, e)); } }
  const s = x - shoreX(z) + noise(x * .12, z * .12) * 1.4; h = mix(-2.4, h, smooth(-8, 1.4, s)); if (s > -1 && s < 5 && h < .3) h = mix(h, .35, smooth(-.5, 1.5, s));
  const [d, i, t] = polyDist(riverPts, x, z); if (d < 8) { const bed = mix(riverPts[i][3], riverPts[Math.min(i + 1, riverPts.length - 1)][3], t); h = Math.min(h, bed + .32 + Math.max(0, d - 1.3) * (bed > 1.2 ? 1.2 : .7)); if (x > shoreX(z) + 1) h = mix(h, Math.max(h, bed + .24), 1 - smooth(4, 8, d)); h = Math.min(h, mix(bed - .5, h, smooth(.55, 1.45, d))); } return h; }
const NX = W * 3 + 1, NZ = D * 3 + 1; let grid = null; export const GRID = { NX, NZ };
export function buildGrid() { if (grid) return grid; grid = new Float32Array(NX * NZ); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) grid[j * NX + i] = heightAt(X0 + i * W / (NX - 1), Z0 + j * D / (NZ - 1)); return grid; }
export function H(x, z) { buildGrid(); const u = clamp((x - X0) / W * (NX - 1), 0, NX - 1.001), v = clamp((z - Z0) / D * (NZ - 1), 0, NZ - 1.001), i = u | 0, j = v | 0, a = u - i, b = v - j, k = j * NX + i; return mix(mix(grid[k], grid[k + 1], a), mix(grid[k + NX], grid[k + NX + 1], a), b); }
export const slope = (x, z) => Math.hypot(H(x + .6, z) - H(x - .6, z), H(x, z + .6) - H(x, z - .6)) / 1.2;
export const inLake = (x, z) => H(x, z) < .1 || inOval(LAKE, x, z) < 1.02 || inOval(LAKE2, x, z) < 1.02 || inOval(LAKE3, x, z) < 1.02;
export const nearFlat = (x, z, k = 1.1) => (Math.hypot(x - SRC.cp1.x, z - SRC.cp1.z) < SRC.cp1.r * 1.25 * k || Math.hypot(x - SRC.cp2.x, z - SRC.cp2.z) < SRC.cp2.r * 1.25 * k) || flats.some(s => Math.hypot(x - s.x, z - s.z) < s.r * k) || cityDist(x, z) < 16.2;
const gauss = (x, z, cx, cz, r) => Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / (2 * r * r));
export const windRes = (x, z) => clamp(.2 + .8 * Math.max(gauss(x, z, -28, -28, 15), .8 * gauss(x, z, 50, -12, 13), .7 * gauss(x, z, -42, -20, 14), .78 * gauss(x, z, 76, -18, 13), .66 * gauss(x, z, 101, 12, 11), .7 * gauss(x, z, -36, -46, 11), .5 * gauss(x, z, 82, 56, 12), .86 * gauss(x, z, 134, -12, 15), .62 * gauss(x, z, 162, 18, 12), .55 * gauss(x, z, 86, 90, 15), .5 * gauss(x, z, 4, 92, 13)) + .22 * smooth(26, 44, z) * smooth(24, 44, x) + noise(x * .05 + 40, z * .05) * .12);
export const sunRes = (x, z) => clamp(.3 + .6 * smooth(-16, 42, z) - .5 * mountainMask(x, z) + .08 * smooth(64, 84, z) + noise(x * .04 - 9, z * .04 + 3) * .1);

/** Насколько точка выше окрестностей: холм или ложбина */
export const prom = (x, z, r = 5) => { let s = 0; for (let i = 0; i < 12; i++) s += H(x + Math.cos(i * .5236) * r, z + Math.sin(i * .5236) * r); return H(x, z) - s / 12; };
/** Ветер и солнце с учётом холмов, 0..1, для карты и подсказок */
export const windAt = (x, z) => clamp(windRes(x, z) + .17 * clamp(prom(x, z), -.6, 1.6));
/** Какую долю года станция работает на полную мощность в этой точке */
export const windCf = (x, z) => .285 + .155 * windRes(x, z) + .03 * clamp(prom(x, z), -.6, 1.6);
export const sunCf = (x, z) => .165 + .065 * sunRes(x, z);
/** Сколько места занимает станция на карте */
export const siteR = (t, mw) => t === 'solar' ? clamp(1.7 + Math.sqrt(mw) * .30, 2.2, 5.9) : t === 'wind' ? clamp(2.2 + Math.sqrt(mw) * .24, 3, 6) : t === 'chp' ? 3.4 : t === 'coal' ? 4.1 : t === 'nuc' ? 4.6 : t === 'hydro' ? 3 : t === 'bess' ? 2 : 3;
export const pipeDist = (x, z) => Math.min(...PIPES.map(P => polyDist(P, x, z)[0]));
const PITS = Object.values(SRC).filter(s => s.pit);
export const railDist = (x, z) => polyDist(RAIL, x, z)[0];
/** До большой воды: озёра, река, море */
export const waterDist = (x, z) => Math.min(riverDist(x, z), Math.max(0, x - shoreX(z)), ...LAKES.map(L => Math.max(0, (inOval(L, x, z) - 1) * (L.a + L.b) / 2)));
/** Можно ли строить в точке и во что обойдётся рельеф. taken: занятые площадки [{x,z,r}] */
export function fit(t, x, z, mw, taken = []) { const R = siteR(t, mw); const no = why => ({ ok: 0, why, R }); if (!inMap(x, z, 3)) return no('Край карты');
  for (let i = 0; i < 9; i++) { const a = i * .785, k = i ? R * .75 : 0; if (inLake(x + Math.cos(a) * k, z + Math.sin(a) * k)) return no('Вода'); } if (riverDist(x, z) < R * .6 + 1) return no('Слишком близко к реке'); if (cityDist(x, z) < 14.5 + R * .8) return no('Здесь город'); if (polyDist(RAIL, x, z)[0] < R * .78 + .5) return no('Здесь железная дорога'); if (pipeDist(x, z) < R * .7) return no('Здесь проходит газовая труба');
  for (const k in PLACES) { const p = PLACES[k]; if (Math.hypot(p.x - x, p.z - z) < p.r + R * .8) return no(`Рядом ${p.name}`); } for (const k in SPOTS) { const p = SPOTS[k]; if (p.r && Math.hypot(p.x - x, p.z - z) < p.r + R * .8) return no(`Рядом ${p.name}`); } for (const k in SRC) { const p = SRC[k]; if (Math.hypot(p.x - x, p.z - z) < p.r * (p.pit ? 1.15 : 1) + R * .8) return no(`Рядом ${p.name}`); } for (const p of HQ) if (Math.hypot(p.x - x, p.z - z) < p.r + R * .8) return no('Здесь офисы'); for (const p of taken) if (Math.hypot(p.x - x, p.z - z) < (p.r + R) * .82) return { ...no(p.lot ? 'Здесь размеченный участок' : 'Место занято'), lot: p.lot };
  let lo = 1e9, hi = -1e9, sl = 0; for (let i = 0; i < 8; i++) { const q = i * .785, h = H(x + Math.cos(q) * R * .8, z + Math.sin(q) * R * .8); lo = Math.min(lo, h); hi = Math.max(hi, h); sl += slope(x + Math.cos(q) * R * .5, z + Math.sin(q) * R * .5) / 8; } const rel = (hi - lo) / R;
  if (t === 'solar') { if (rel > .55) return no('Слишком крутой склон для панелей'); return { ok: 1, R, slope: rel, cost: 1 + .32 * Math.max(0, rel - .12) }; } if (t === 'wind') { if (sl > 1.5) return no('Кран сюда не поднимется'); return { ok: 1, R, slope: sl, cost: 1 + .13 * clamp(sl, 0, 1.4) }; }
  if (t === 'coal') { const w = railDist(x, z), p = Math.min(...PITS.map(s => Math.hypot(s.x - x, s.z - z))); if (w > 12 && p > 22) return no('Уголь сюда не привезти: далеко и от железной дороги, и от разреза'); if (hi - lo > .85) return no('Нужна ровная площадка'); return { ok: 1, R, slope: rel, pit: p <= 22 ? 1 : 0, cost: 1 + .006 * Math.min(w, p) }; }
  if (t === 'nuc') { if (waterDist(x, z) > 12) return no('Реактору нужна большая вода рядом'); if (cityDist(x, z) < 60) return no('Слишком близко к городу'); if (hi - lo > .85) return no('Нужна ровная площадка'); return { ok: 1, R, slope: rel, cost: 1 }; }
  if (hi - lo > .85) return no('Нужна ровная площадка'); if (t === 'ccgt') { const p = pipeDist(x, z); if (p > 9) return no('До газовой трубы слишком далеко'); return { ok: 1, R, slope: rel, pipe: p, cost: 1 + .012 * p }; } return { ok: 1, R, slope: rel, cost: 1 }; }
/** Что заметит внимательный человек на месте. Возвращает возможные беды с вероятностью */
export function hints(t, x, z) { const o = [], lake = Math.min(inOval(LAKE, x, z), inOval(LAKE2, x, z), 1 + (inOval(LAKE3, x, z) - 1) * 2.2), sea = x - shoreX(z), mt = mountainMask(x, z), mine = Math.min(Math.hypot(x - PLACES.mine.x, z - PLACES.mine.z), Math.hypot(x - PLACES.copper.x, z - PLACES.copper.z)), gr = Math.hypot(x - PLACES.gres.x, z - PLACES.gres.z);
  if (t === 'solar') { if (sea < 13 || lake < 2.2 || riverDist(x, z) < 6) o.push(['fog', .6, 'Рядом вода, по утрам туман']); if (mine < 17 || gr < 10) o.push(['dust', .65, mine < 17 ? 'Рудник рядом, летит пыль' : 'Трубы ГРЭС рядом, летит зола']); }
  if (t === 'wind') { if (mt > .25) o.push(['eagles', .5, 'В этих горах гнездятся орлы']); if (windRes(x, z) < .3) o.push(['calm', .35, 'Летом в степи бывает штиль']); }
  if (t === 'coal') { o.push(['railq', .4, 'Зимой на дороге не хватает вагонов']); o.push(['ash', .35, 'Местный уголь зольный']); o.push(['filtr', .3, 'Экологи следят за каждой трубой']); } if (t === 'nuc') { o.push(['seis', .35, 'На карте геологов тут проходит старый разлом']); o.push(['hear', .5, 'В соседних аулах боятся слова «атом»']); if (waterDist(x, z) > 7) o.push(['warm', .4, 'До воды далековато, летом охлаждать труднее']); }
  if (z > 33 && (t === 'solar' || t === 'wind' || t === 'bess')) o.push(['soil', .45, 'Белёсая земля похожа на солончак']); if (t !== 'bess' && z > 18 && x > -20 && x < 30) o.push(['kurgan', .3, 'В степи видны старые курганы']); if (t !== 'ccgt' && t !== 'bess' && z > 12 && x < -18) o.push(['pasture', .35, 'Здесь пасут скот соседние аулы']); return o; }
