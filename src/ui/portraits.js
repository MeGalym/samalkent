// Портреты персонажей: плоские формы, свет слева, тень справа.
const F = {
  erlan:  { skin: '#C98F68', bg: '#8FB6C9', hair: '#E4E2DA', style: 'short', cloth: '#1F2D4A', shirt: '#F4F1E6', brow: '#CFCBC0', mous: '#DEDBD0', age: 1, wide: 1.04, lips: '#8F4F42' },
  roza:   { skin: '#E3B48F', bg: '#C9B7D8', hair: '#C9CCC6', style: 'bob', glasses: 'round', cloth: '#5A3E78', col: '#FFC93C', scarf: '#8E5BB5', brow: '#8F928C', age: 1, lips: '#B9604F' },
  arman:  { skin: '#D2A07A', bg: '#F0C96A', hair: '#1E1D20', style: 'side', cloth: '#15223D', shirt: '#FFFFFF', brow: '#1E1D20', beard: '#2B2522', wide: 1.05, lips: '#9A5B4C' },
  aiya:   { skin: '#EBC3A0', bg: '#7FD0D3', hair: '#17181C', style: 'bun', glasses: 'rect', cloth: '#0E6F7C', shirt: '#F5F8FC', brow: '#17181C', lips: '#B9564E' },
  akim:   { skin: '#E1AE88', bg: '#B7D3E8', hair: '#4A2A1C', style: 'bob', cloth: '#17306B', col: '#FFC93C', scarf: '#1BA7A6', brow: '#3A2218', lips: '#B23A3A', ear: '#FFC93C' },
  marat:  { skin: '#DBA57C', bg: '#FFD56B', hair: '#241C19', style: 'messy', cloth: '#E8762F', shirt: '#FFF6DC', brow: '#241C19', freck: 1, lips: '#B8604F' },
  daniyar:{ skin: '#D39F78', bg: '#A9D9D4', hair: '#2A211D', style: 'short', cloth: '#2F6E72', turtle: 1, brow: '#2A211D', beard: '#3A2E28', lips: '#96584A' },
  larisa: { skin: '#F0CDB2', bg: '#D7B8A8', hair: '#A8432E', style: 'bob', cloth: '#5B2E3A', col: '#F2D27A', scarf: '#C04A5A', brow: '#7A3526', age: 1, lips: '#C0283A', ear: '#F2D27A' },
  bekzat: { skin: '#D2A07A', bg: '#8C97B8', hair: '#141416', style: 'side', glasses: 'shades', cloth: '#22242C', shirt: '#E9DCF2', brow: '#141416', wide: 1.08, heavy: 1, lips: '#9A5B4C' },
  olzhas: { skin: '#C58C64', bg: '#B7C6A0', hair: '#3B3430', style: 'short', hat: '#2C7FC4', cloth: '#33516E', vest: '#F0803C', brow: '#3B3430', mous: '#3B3430', lips: '#8F4F42' },
  hanna:  { skin: '#F3D3BA', bg: '#9FC4E0', hair: '#E9D9A6', style: 'braid', cloth: '#26486B', shirt: '#FFFFFF', brow: '#B79A55', lips: '#B9685B' },
  timur:  { skin: '#D8A47C', bg: '#E98A76', hair: '#1A1718', style: 'side', cloth: '#A32B22', shirt: '#1C1C22', brow: '#1A1718', beard: '#2A2221', lips: '#A25B4C' },
  gulnar: { skin: '#E2B189', bg: '#F0D48A', hair: '#2B1D1A', style: 'bun', cloth: '#7A5A10', shirt: '#FBF3DC', brow: '#2B1D1A', age: 1, lips: '#A8463C', ear: '#1BA7A6' },
  robert: { skin: '#EFC9AE', bg: '#B9B0E0', hair: '#B9B7AF', style: 'bald', glasses: 'round', cloth: '#3A3566', shirt: '#F4F4FA', brow: '#9A978E', age: 1, wide: 1.06, lips: '#B06A5C' },
  kairat: { skin: '#C98F68', bg: '#B9CC8A', hair: '#5B5752', style: 'side', cloth: '#26331C', shirt: '#F4F2E6', brow: '#3A3632', mous: '#5B5752', age: 1, wide: 1.1, heavy: 1, lips: '#8F4F42' },
  leila:  { skin: '#D9A57C', bg: '#F3B7D2', hair: '#17131A', style: 'bun', cloth: '#6E1D4B', col: '#F2D27A', brow: '#17131A', lips: '#C2305A', ear: '#F2D27A' },
  aida:   { skin: '#E8BB96', bg: '#6FA9C0', hair: '#17181C', style: 'crop', streak: '#2FB7B0', cloth: '#20262B', turtle: 1, brow: '#17181C', lips: '#B5564C', headset: 1 },
  erzhan: { skin: '#C98F68', bg: '#C98A57', hair: '#6B6661', style: 'short', hat: '#E8812F', cloth: '#4B5A63', brow: '#4E4843', mous: '#6B6661', age: 1, wide: 1.06, lips: '#8F4F42' },
  serik:  { skin: '#C48A62', bg: '#9AA7B5', hair: '#1F1B19', style: 'short', hat: '#F1EEE2', lamp: 1, cloth: '#5B6470', vest: '#E8762F', brow: '#1F1B19', beard: '#2A2320', lips: '#8F4F42' },
  rustam: { skin: '#C78F6A', bg: '#5E8CA6', hair: '#A9A7A0', style: 'short', cap: '#1E2F45', cloth: '#22384F', turtle: 1, brow: '#77746D', beard: '#B9B7AF', age: 1, wide: 1.04, lips: '#8F4F42' },
  madina: { skin: '#E6B48B', bg: '#C8CF8E', hair: '#3A2218', style: 'kerchief', ker: '#D8488E', cloth: '#5B7FA6', shirt: '#F0E3C8', brow: '#3A2218', lips: '#B85C4C', freck: 1 },
  leon:   { skin: '#EBC6A6', bg: '#8E7CC3', hair: '#E9D9A6', style: 'messy', glasses: 'shades', cloth: '#3B3F46', hood: '#4A4F58', brow: '#8A7442', lips: '#B87362' },
  nurlan: { skin: '#C48A62', bg: '#C9B79A', hair: '#2A2523', style: 'short', hat: '#F2B632', cloth: '#6B6258', vest: '#F0803C', brow: '#2A2523', mous: '#2A2523', wide: 1.05, lips: '#8F4F42' },
  asem:   { skin: '#E8BB96', bg: '#8FD0D8', hair: '#2B1D1A', style: 'braid', cloth: '#F4F8FA', shirt: '#2FB4C8', brow: '#2B1D1A', lips: '#B5564C', ear: '#2FB4C8' },
  dana:   { skin: '#DBA57C', bg: '#A8C8E8', hair: '#17181C', style: 'bob', cloth: '#1E2A44', col: '#5AA6D8', scarf: '#E04A35', brow: '#17181C', lips: '#B23A3A' },
  sanzhar:{ skin: '#D8A47C', bg: '#8E9BE0', hair: '#1A1718', style: 'crop', glasses: 'round', cloth: '#26283A', turtle: 1, brow: '#1A1718', lips: '#A25B4C', headset: 1 },
  baurzhan:{ skin: '#BF8259', bg: '#D9A06A', hair: '#8A8580', style: 'short', hat: '#E8812F', lamp: 1, cloth: '#54483E', brow: '#6B6661', beard: '#8A8580', age: 1, wide: 1.06, lips: '#8F4F42' },
  helga:  { skin: '#F0CDB2', bg: '#5FB0A8', hair: '#DDBE78', style: 'braid', cloth: '#1F6F78', shirt: '#F3EFE2', brow: '#A98A4B', lips: '#B9685B' },
  kulash: { skin: '#D9A27A', bg: '#F2C38B', hair: '#8F8A84', style: 'kerchief', ker: '#F4F0E6', cloth: '#8E2F3C', fur: '#6B4A36', brow: '#77726C', age: 1, wide: 1.05, lips: '#A8463C', ear: '#1BA7A6' },
  tleu:   { skin: '#D2A07A', bg: '#A9C7B4', hair: '#D8D6CE', style: 'bald', glasses: 'round', cloth: '#5C4A36', turtle: 1, brow: '#B7B4AB', mous: '#D8D6CE', beard: '#D8D6CE', age: 1, lips: '#96584A' },
  palych: { skin: '#E0AC88', bg: '#B8C4CE', hair: '#8C8780', style: 'short', hat: '#F2B632', cloth: '#2F4A66', vest: '#F0803C', brow: '#6F6A64', mous: '#A6A199', age: 1, wide: 1.09, heavy: 1, lips: '#9A5B4C' },
  daulet: { skin: '#BF8259', bg: '#BFD59A', hair: '#EDEBE3', style: 'short', kalpak: 1, cloth: '#1F5E63', shirt: '#F4EFE0', brow: '#EDEBE3', beard: '#F0EEE6', mous: '#F0EEE6', age: 1, lips: '#8F4F42' },
  ainur:  { skin: '#EBC3A0', bg: '#9DB8E6', hair: '#17181C', style: 'braid', cloth: '#E4EEF7', fur: '#FFFFFF', brow: '#17181C', lips: '#B9564E', freck: 1 },
  kamila: { skin: '#E8BB96', bg: '#CFE6F5', hair: '#5A2F1E', style: 'messy', cloth: '#C8372D', turtle: 1, brow: '#3A2218', lips: '#C0283A', ear: '#FFFFFF' },
  ilyas:  { skin: '#C48A62', bg: '#D6A77C', hair: '#3A2E28', style: 'messy', cloth: '#6E7B4A', shirt: '#E9E0C6', brow: '#2A211D', beard: '#3A2E28', lips: '#96584A' },
  zere:   { skin: '#DDAA80', bg: '#E3B27A', hair: '#241712', style: 'crop', streak: '#8C5A34', glasses: 'round', cloth: '#A06A3C', shirt: '#F7EFDC', brow: '#241712', lips: '#B5564C' },
  dinara: { skin: '#E1AE88', bg: '#7CC4E4', hair: '#1B1718', style: 'crop', streak: '#1B1718', cloth: '#7A4B2A', fur: '#E9D9BE', brow: '#1B1718', lips: '#B23A3A', headset: 1 },
  musa:   { skin: '#C58C64', bg: '#E0C27E', hair: '#5E5852', style: 'short', kalpak: 1, cloth: '#7A3140', shirt: '#EFE3C4', brow: '#4A4540', mous: '#5E5852', beard: '#5E5852', age: 1, wide: 1.05, lips: '#8F4F42' },
  yakov:  { skin: '#E9BC9C', bg: '#8FB3C4', hair: '#E6E4DC', style: 'short', cap: '#1E2F45', cloth: '#2A3F57', turtle: 1, brow: '#D8D6CE', beard: '#F0EEE6', mous: '#F0EEE6', age: 1, heavy: 1, wide: 1.04, lips: '#A8604F' },
  beibit: { skin: '#B97B52', bg: '#C9DB8C', hair: '#1E1A18', style: 'side', cloth: '#1F6B4F', shirt: '#F7F3E3', vest: '#154D39', brow: '#1E1A18', mous: '#1E1A18', lips: '#8F4F42' },
  arsen:  { skin: '#C98F68', bg: '#E88F63', hair: '#2A211D', style: 'messy', glasses: 'shades', cloth: '#3F6A74', shirt: '#F3E9D2', brow: '#2A211D', beard: '#33271F', lips: '#96584A' },
  nazar:  { skin: '#C08058', bg: '#8CCBD0', hair: '#7E7770', style: 'short', hat: '#3F7F5F', cloth: '#E0B23C', turtle: 1, brow: '#5F5953', mous: '#7E7770', age: 1, wide: 1.06, lips: '#8F4F42' },
  tomiris:{ skin: '#E6B48B', bg: '#B8E0C8', hair: '#101114', style: 'bob', glasses: 'rect', cloth: '#0F3D3A', col: '#FFC93C', scarf: '#17825A', brow: '#101114', lips: '#B23A3A', ear: '#FFC93C' },
};
const dark = (h, k) => '#' + [1, 3, 5].map(i => Math.max(0, Math.min(255, Math.round(parseInt(h.slice(i, i + 2), 16) * k))).toString(16).padStart(2, '0')).join('');
let uid = 0;
export function portrait(id, mood = 0, cls = '') { const f = F[id] || F.aiya, u = 'p' + ++uid, W = f.wide || 1, sk = f.skin, sh = dark(sk, .82), o = []; const hx = x => 100 + (x - 100) * W;
  const head = `M${hx(62)} 82C${hx(60)} 46 ${hx(80)} 34 100 34S${hx(140)} 46 ${hx(138)} 82C${hx(138)} ${f.heavy ? 116 : 108} ${hx(f.heavy ? 130 : 122)} ${f.heavy ? 138 : 136} 100 ${f.heavy ? 140 : 139}S${hx(62)} ${f.heavy ? 116 : 108} ${hx(62)} 82Z`;
  o.push(`<rect width="200" height="220" fill="${f.bg}"/><path d="M0 0h200v70L0 150z" fill="#fff" opacity=".10"/>`);
  if (f.style === 'bob') o.push(`<path d="M50 88C46 38 74 20 100 20s56 18 50 70c0 22 2 34-6 42H56c-8-8-6-24-6-44z" fill="${dark(f.hair, .82)}"/>`);
  if (f.style === 'bun') o.push(`<circle cx="100" cy="20" r="19" fill="${f.hair}"/><path d="M56 80C54 40 78 26 100 26s46 14 44 56l-4 28H60z" fill="${dark(f.hair, .85)}"/>`);
  if (f.style === 'braid') o.push(`<path d="M54 84C52 40 76 24 100 24s50 16 46 62l-6 34H60z" fill="${dark(f.hair, .84)}"/><path d="M140 110c14 10 10 22 4 30 10 8 8 20 0 28 6 8 4 18-6 24-8-14-4-20-2-28-8-8-6-18 0-26-6-8-4-20 4-28z" fill="${f.hair}"/>`);
  if (f.hood) o.push(`<path d="M42 100C38 40 70 14 100 14s64 26 58 88c0 30 8 44 14 60H28c8-16 14-32 14-62z" fill="${f.hood}"/><path d="M52 100C48 48 76 26 100 26s54 22 48 76c-2 26 0 38 0 44H52z" fill="${dark(f.hood, .62)}"/>`);
  o.push(`<path d="M82 122h36v36c0 10-36 10-36 0z" fill="${sh}"/>`);
  o.push(`<path d="M14 220c0-44 26-58 62-66 8 14 40 14 48 0 36 8 62 22 62 66z" fill="${f.cloth}"/><path d="M124 154c36 8 62 22 62 66h-40c4-26-6-48-22-66z" fill="#000" opacity=".16"/>`);
  if (f.shirt) o.push(`<path d="M76 154c8 14 40 14 48 0l8 8-32 46-32-46z" fill="${f.shirt}"/><path d="M76 154 58 164l34 48 8-4zM124 154l18 10-34 48-8-4z" fill="${dark(f.cloth, .8)}"/>`);
  if (f.turtle) o.push(`<path d="M78 136h44v22c-8 10-36 10-44 0z" fill="${dark(f.cloth, 1.25)}"/>`);
  if (f.scarf) o.push(`<path d="M68 146c14 18 50 18 64 0l10 14c-20 22-64 22-84 0z" fill="${f.scarf}"/><path d="M96 168l-14 44h22l6-42z" fill="${dark(f.scarf, .86)}"/><path d="M72 158l6 8M88 168l4 9M108 168l-3 9M126 160l-7 8" stroke="${f.col}" stroke-width="4"/>`);
  if (f.fur) o.push(`<path d="M44 176c4-26 24-32 36-34 6 18 34 18 40 0 12 2 32 8 36 34-10 6-24 4-30-6-10 18-42 18-52 0-6 10-20 12-30 6z" fill="${f.fur}"/>`);
  if (f.vest) o.push(`<path d="M40 176l16-10 14 54H50zM160 176l-16-10-14 54h20z" fill="${f.vest}"/>`);
  o.push(`<ellipse cx="${hx(61)}" cy="88" rx="7" ry="11" fill="${sh}"/><ellipse cx="${hx(139)}" cy="88" rx="7" ry="11" fill="${dark(sk, .74)}"/>`);
  if (f.ear) o.push(`<circle cx="61" cy="104" r="4" fill="${f.ear}"/><circle cx="139" cy="104" r="4" fill="${f.ear}"/>`);
  o.push(`<clipPath id="${u}"><path d="${head}"/></clipPath><path d="${head}" fill="${sk}"/><g clip-path="url(#${u})"><path d="M112 20c16 40 14 84-6 124h50V20z" fill="${sh}" opacity=".75"/><ellipse cx="80" cy="106" rx="11" ry="7" fill="#D9705A" opacity=".20"/><ellipse cx="124" cy="106" rx="10" ry="7" fill="#D9705A" opacity=".16"/>`);
  if (f.beard) o.push(`<path d="M50 96c10 4 12 14 24 14 8-6 44-6 52 0 12 0 14-10 24-14v56H50z" fill="${f.beard}"/>`);
  o.push('</g>'); if (f.age) o.push(`<path d="M72 97q6 4 12 2M116 99q6 2 12-2M78 54q22-5 44 0" stroke="${dark(sk, .72)}" stroke-width="1.800" fill="none" stroke-linecap="round" opacity=".7"/>`); if (f.freck) o.push([[76, 102], [82, 105], [88, 101], [114, 101], [120, 105], [126, 102]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="1.300" fill="#A8643F"/>`).join(''));
  const by = 73 - mood * 2.500, bt = mood < -.2 ? 4 : mood > .3 ? -1.500 : 0; o.push(`<g stroke="${f.brow}" stroke-width="${f.heavy ? 7 : 4.500}" stroke-linecap="round"><path d="M74 ${by + (bt > 0 ? -1 : 1.500)}L92 ${by + bt}"/><path d="M108 ${by + bt}L126 ${by + (bt > 0 ? -1 : 1.500)}"/></g>`);
  o.push(`<g class="eyes"><ellipse cx="84" cy="87" rx="6.500" ry="${f.heavy ? 3.800 : 5}" fill="#FBF7EC"/><ellipse cx="116" cy="87" rx="6.500" ry="${f.heavy ? 3.800 : 5}" fill="#F0EADB"/><circle cx="85" cy="87" r="3.300" fill="#2A1D18"/><circle cx="117" cy="87" r="3.300" fill="#2A1D18"/><circle cx="84" cy="85.800" r="1" fill="#fff"/><circle cx="116" cy="85.800" r="1" fill="#fff"/><path d="M77 84q7-5 14 0M109 84q7-5 14 0" stroke="${dark(sk, .55)}" stroke-width="2" fill="none"/></g>`);
  o.push(`<path d="M101 86c3 8 6 14 5 18-3 3-8 3-11 1" fill="none" stroke="${dark(sk, .68)}" stroke-width="2.500" stroke-linecap="round"/>`);
  const m = Math.max(-1, Math.min(1, mood)) * 7; o.push(m > 4 ? `<path d="M86 ${119 - m * .2}Q100 ${121 + m * 1.500} 114 ${119 - m * .2}Q100 ${122 + m * .4} 86 ${119 - m * .2}Z" fill="#FBF7EC" stroke="${f.lips}" stroke-width="3" stroke-linejoin="round"/>` : `<path d="M87 ${120 - m * .3}Q100 ${120 + m} 113 ${120 - m * .3}" fill="none" stroke="${f.lips}" stroke-width="4" stroke-linecap="round"/>`);
  if (f.mous) o.push(`<path d="M74 118c8-12 20-10 26-6 6-4 18-6 26 6-10-2-16 0-26 0s-16-2-26 0z" fill="${f.mous}"/>`);
  if (f.style === 'bob') o.push(`<path d="M58 92C52 48 76 24 102 25c30 1 46 24 40 66-6-6-8-22-10-32-20 2-40-2-50-10-6 14-16 22-24 43z" fill="${f.hair}"/>`);
  if (f.style === 'side') o.push(`<path d="M60 78C54 40 78 24 104 25c26 0 40 18 36 53-6-6-6-14-8-22-18 2-38-2-46-10-4 12-18 14-26 32z" fill="${f.hair}"/>`);
  if (f.style === 'bald') o.push(`<path d="M${hx(60)} 86c-5-14-3-26 3-32 0 12 0 18 3 24zM${hx(140)} 86c5-14 3-26-3-32 0 12 0 18-3 24z" fill="${f.hair}"/><path d="M78 44q14-7 28-4" stroke="#fff" stroke-width="5" opacity=".28" fill="none" stroke-linecap="round"/>`);
  if (f.style === 'bun') o.push(`<path d="M59 82C54 44 78 25 100 25s46 18 41 57c-8-14-14-30-32-36-16 10-38 12-50 36z" fill="${f.hair}"/>`);
  if (f.style === 'crop') o.push(`<path d="M58 86C50 44 76 22 104 23c28 1 44 24 38 62-6-4-8-14-10-24-22 4-32-4-42-12-4 14-20 18-32 37z" fill="${f.hair}"/><path d="M92 26c-14 8-28 24-32 52 12-16 26-22 30-29 2-8 4-16 2-23z" fill="${f.streak}"/>`);
  if (f.style === 'messy') o.push(`<path d="M60 76C56 40 80 26 102 27c24 0 42 16 38 48-6-4-8-10-10-16l-10 6-8-8-12 8-10-8-10 10-8-4c-4 4-8 6-12 13z" fill="${f.hair}"/>`);
  if (f.style === 'braid') o.push(`<path d="M59 88C52 44 78 24 100 25c26 0 46 18 41 62-10-10-16-26-24-38-20 12-44 12-58 39z" fill="${f.hair}"/>`);
  if (f.style === 'short' && !f.hat && !f.cap) o.push(`<path d="M60 74C58 40 78 26 100 26s42 14 40 48c-8-10-8-18-14-22-16 4-38 4-52 0-6 4-6 12-14 22z" fill="${f.hair}"/>`);
  if (f.style === 'kerchief') o.push(`<path d="M52 92C44 40 74 18 100 18s58 24 48 76c-6-18-12-34-22-40-16-6-38-6-52 0-10 8-16 20-22 38z" fill="${f.ker}"/><path d="M62 62q38-26 76 0M58 50q42-28 84 0" stroke="#F3E7B8" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round" fill="none"/><path d="M74 54c14-6 38-6 52 0-14 2-38 4-52 14z" fill="${f.hair}"/>`);
  if (f.hat) o.push(`<path d="M58 62C56 28 78 12 100 12s46 16 42 50z" fill="${f.hat}"/><path d="M116 14c18 8 28 24 26 48h-20c4-18 2-34-6-48z" fill="#000" opacity=".14"/><path d="M50 60q50-14 100 0v8q-50-12-100 0z" fill="${dark(f.hat, .86)}"/><path d="M96 12h8v42h-8z" fill="#fff" opacity=".25"/>`); if (f.lamp) o.push('<rect x="88" y="38" width="24" height="18" rx="4" fill="#46524F"/><circle cx="100" cy="47" r="6" fill="#FFE9A8"/>');
  if (f.kalpak) o.push('<path d="M54 62C58 44 78 -6 100 -10c22 4 42 54 46 72z" fill="#F6F2E6"/><path d="M100-10c10 20 14 48 12 72h34C142 44 122-6 100-10z" fill="#000" opacity=".09"/><path d="M100-10v70M76 24c8 8 8 18 2 28M124 24c-8 8-8 18-2 28" stroke="#2B4C7E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M46 64q10-12 24-6 30-10 60 0 14-6 24 6-6 10-20 6-34-10-68 0-14 4-20-6z" fill="#2B4C7E"/>');
  if (f.cap) o.push(`<path d="M54 52C50 28 74 16 100 16s52 12 46 36c-20-8-72-8-92 0z" fill="#F1EEE2"/><path d="M58 50h84v14H58z" fill="${f.cap}"/><path d="M62 64q38 14 76 0l-4 9q-34 9-68 0z" fill="#101A26"/><circle cx="100" cy="54" r="7" fill="#D9A441"/>`);
  if (f.glasses === 'round') o.push('<g fill="#DDEBEA" fill-opacity=".22" stroke="#3A3A38" stroke-width="2.600"><circle cx="83" cy="88" r="13"/><circle cx="117" cy="88" r="13"/></g><path d="M96 87q4-3 8 0" stroke="#3A3A38" stroke-width="2.600" fill="none"/>');
  if (f.glasses === 'rect') o.push('<g fill="#DDEBEA" fill-opacity=".20" stroke="#26282B" stroke-width="2.600"><rect x="71" y="79" width="25" height="17" rx="4"/><rect x="104" y="79" width="25" height="17" rx="4"/></g><path d="M96 86h8" stroke="#26282B" stroke-width="2.600"/>');
  if (f.glasses === 'shades') o.push('<path d="M66 78h68v10c0 10-26 14-31 2h-6c-5 12-31 8-31-2z" fill="#17181C"/><path d="M72 81h16l-8 12z" fill="#8CFF4A" opacity=".55"/>');
  if (f.headset) o.push('<path d="M140 80c4 26-8 40-26 42" stroke="#2FB7B0" stroke-width="3" fill="none"/><rect x="134" y="78" width="11" height="22" rx="5" fill="#2FB7B0"/><circle cx="113" cy="122" r="4" fill="#20262B"/>');
  return `<svg class="face ${cls}" viewBox="0 0 200 220" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${o.join('')}</svg>`; }
