// Из чего собирают станцию и сколько это стоит на самом деле.
// Варианты: c цена стройки, e энергия, o уход, t срок, risk насколько плывут смета и сроки. Всё относительно обычного проекта.
import { clamp } from '../core/land.js';

/** Настоящие цены за мегаватт, млн $. usd: цена в игре; lo..hi: разброс в источниках; year: на сколько дешевеет за год */
export const COST = {
  solar: { usd: .68, lo: .59, hi: 1.07, year: .985, src: 'В среднем по миру 0,69 (IRENA, 2024). Станции Казахстана 2026 года около 0,6, проект на 300 МВт под Туркестаном 1,07' },
  wind: { usd: 1.25, lo: 1.04, hi: 1.4, year: .992, src: 'В среднем по миру 1,04 (IRENA, 2024). Проект «Мирный» на 1 ГВт с накопителем 1,2–1,4' },
  ccgt: { usd: 1.35, lo: 1.18, hi: 1.5, year: 1, src: 'Станция в Актау на 160 МВт: от 1,2 до 1,5. В справочнике Минэнерго США 1,18–1,33' },
  peaker: { usd: .87, lo: .87, hi: 1.43, year: 1, src: 'Простая газовая турбина, справочник Минэнерго США' },
  coal: { usd: 2.25, lo: 2.2, hi: 2.6, year: 1, src: 'Новая угольная станция в Курчатове: 759 млрд ₸ за 700 МВт. В других новостях о ней 881 млрд' },
  nuc: { usd: 6, lo: 6, hi: 12.7, year: .997, src: 'АЭС «Балхаш»: около 14,4 млрд $ за два блока по 1200 МВт. Первые малые реакторы в Канаде выходят вдвое дороже' },
  hydro: { usd: 2.1, lo: 2.1, hi: 3.42, year: 1, src: 'Две Рудничные ГЭС в Жетысу за 45 млрд ₸, пересчёт по выработке. В справочнике Минэнерго США 3,42' },
  bess: { usd: .56, lo: .56, hi: 1.27, year: .97, src: 'Батарея на 4 часа по 140 $ за кВт·ч (IRENA, 2025). Пару лет назад в США было 1,27' },
  chp: { usd: 2.9, lo: 2.6, hi: 3.2, year: 1, src: 'Новые угольные ТЭЦ: Семей 420 млрд ₸ за 360 МВт, Кокшетау 347 млрд ₸ за 240 МВт' },
};
const FX0 = 447;
/** Сколько тенге (млн) стоит мегаватт сегодня: две трети цены в долларах, треть местная работа */
export const unit = (S, t, k = COST[t].usd) => k * Math.pow(COST[t].year, S.m / 12) * (.65 * S.fx + .35 * FX0 * Math.pow(S.I, .95));
/** Насколько ваши улучшения удешевляют стройку */
export const capk = (S, t, mw) => { const m = S.md; return m ? m.capex * (t === 'bess' ? m.c_bess : 1) * (m.giant ? mw >= 100 ? .94 : 1.04 : 1) : 1; };
/** Большая станция дешевле за мегаватт */
export const scale = mw => Math.pow(60 / Math.max(10, mw), .07);

const crew = { k: 'crew', n: 'Подрядчик', o: { cheap: { n: 'Подешевле', d: 'Смета часто растёт, сроки плывут', c: .92, risk: 2 }, sure: { n: 'Надёжный', d: 'Строит как обещал' }, fast: { n: 'Быстрый', d: 'Энергия пойдёт раньше', c: 1.03, t: .62, risk: .3 } } };
const stor = { k: 'stor', n: 'Накопитель рядом', o: { 0: { n: 'Без него', d: 'Продаём сразу, отклонения платим' }, 2: { n: 'На 2 часа', d: 'Часть дня продаётся вечером', store: 2 }, 4: { n: 'На 4 часа', d: 'Больше вечера и немного платы за мощность', store: 4 } } };
export const PARTS = {
  solar: [
    { k: 'panel', n: 'Панели', o: { cheap: { n: 'Дешёвые', d: 'Быстрее стареют, чаще ломаются', c: .91, e: .97, o: 1.35, dec: .005 }, std: { n: 'Обычные', d: 'Проверенный вариант' }, bifi: { n: 'Двусторонние', d: 'Ловят свет, отражённый от земли и снега', c: 1.06, e: 1.065 } } },
    { k: 'mount', n: 'Как стоят', o: { fix: { n: 'Лицом на юг', d: 'Пик в полдень, когда энергия дешевле' }, ew: { n: 'Восток и запад', d: 'Энергии меньше, зато утром и под вечер', c: .95, e: .905 }, track: { n: 'Поворотные', d: 'Идут за солнцем, нужна ровная земля', c: 1.16, e: 1.165, o: 1.5 } } },
    { k: 'inv', n: 'Инверторы', o: { small: { n: 'Впритык', d: 'В ясный полдень часть энергии пропадёт', c: .95, e: .965 }, std: { n: 'С запасом', d: 'Принимают всё, что дают панели' } } }, stor, crew],
  wind: [
    { k: 'tower', n: 'Высота башен', o: { low: { n: '90 метров', d: 'Дешевле, но внизу дует слабее', c: .93 }, std: { n: '120 метров', d: 'Обычная высота' }, high: { n: '160 метров', d: 'Окупается там, где у земли тихо', c: 1.09 } } },
    { k: 'rotor', n: 'Лопасти', o: { short: { n: 'Короткие', d: 'Для сильного ветра в горах', c: .95 }, std: { n: 'Средние', d: 'Подходят почти везде' }, long: { n: 'Длинные', d: 'Для слабого ветра в степи, в горах ломаются', c: 1.07 } } },
    { k: 'gap', n: 'Расстановка', o: { tight: { n: 'Плотно', d: 'Меньше дорог и кабеля, башни мешают друг другу', c: .93, e: .93 }, std: { n: 'Обычно', d: 'Шесть диаметров между башнями' }, wide: { n: 'Просторно', d: 'Каждой башне свой ветер', c: 1.04, e: 1.035 } } }, stor, crew],
  ccgt: [
    { k: 'turb', n: 'Турбина', o: { simple: { n: 'Простая', d: 'Дёшево и быстро, газа уходит в полтора раза больше. Хороша в резерве', c: .70, t: .7, gas: 1.5, flex: .25 }, std: { n: 'Парогазовая', d: 'Обычный выбор' }, best: { n: 'Новейшая', d: 'Экономит газ', c: 1.11, gas: .91 } } },
    { k: 'gear', n: 'Оборудование', o: { used: { n: 'С разборки', d: 'Ломается вдвое чаще, служит меньше', c: .80, o: 1.8, life: -9, t: .85 }, std: { n: 'Новое', d: 'С гарантией завода' } } }, crew],
  coal: [
    { k: 'boil', n: 'Котёл', o: { sub: { n: 'Простой', d: 'Дешевле, но угля ест больше', c: .90, gas: 1.14 }, std: { n: 'Сверхкритический', d: 'Обычный выбор для новой станции' }, ultra: { n: 'Новейший', d: 'Угля нужно меньше, квот тоже', c: 1.11, gas: .90 } } },
    { k: 'filt', n: 'Фильтры на трубе', o: { min: { n: 'По нижней планке', d: 'Город запомнит: репутация −9', c: .94 }, std: { n: 'Обычные', d: 'Репутация −5' }, full: { n: 'Полная очистка', d: 'Из трубы идёт почти чистый пар, репутация −1', c: 1.08, o: 1.12 } } }, crew],
  nuc: [
    { k: 'core', n: 'Проект реактора', o: { std: { n: 'Проверенный', d: 'Такие уже работают в мире' }, fresh: { n: 'Новейший модуль', d: 'На бумаге дешевле и быстрее, но первых таких никто не строил', c: .87, t: .88, risk: 2.8 } } },
    { k: 'cool', n: 'Охлаждение', o: { lake: { n: 'Водой из озера', d: 'Дешевле, в жару мощность чуть ниже', c: .97, e: .98 }, std: { n: 'Градирня', d: 'Не греет озеро и не зависит от жары' } } },
    { k: 'crew', n: 'Кто строит', o: { sure: { n: 'Опытный подрядчик', d: 'Строил такие станции раньше' }, cheap: { n: 'Самый дешёвый', d: 'Смета и сроки поплывут', c: .93, risk: 3 } } }],
  hydro: [
    { k: 'dam', n: 'Плотина', o: { run: { n: 'Низкая', d: 'Без водохранилища: вода течёт, когда хочет', c: .84, e: .93, firm: -.3, flex: -.3 }, std: { n: 'С водохранилищем', d: 'Воду можно придержать до вечера' } } }, crew],
  bess: [
    { k: 'hours', n: 'На сколько часов', o: { 2: { n: '2 часа', d: 'Дешевле. Хорош на балансирующем рынке', c: .58 }, 4: { n: '4 часа', d: 'Покрывает вечерний пик' }, 6: { n: '6 часов', d: 'Почти целая станция для рынка мощности', c: 1.36 } } },
    { k: 'cell', n: 'Батареи', o: { cheap: { n: 'Дешёвые', d: 'Быстро теряют ёмкость', c: .82, dec: .015, o: 1.3 }, std: { n: 'С гарантией', d: 'Завод меняет слабые' } } }, crew],
};
export const PLAIN = { solar: { panel: 'std', mount: 'fix', inv: 'std', stor: 0, crew: 'sure' }, wind: { tower: 'std', rotor: 'std', gap: 'std', stor: 0, crew: 'sure' }, ccgt: { turb: 'std', gear: 'std', crew: 'sure' }, coal: { boil: 'std', filt: 'std', crew: 'sure' }, nuc: { core: 'std', cool: 'std', crew: 'sure' }, hydro: { dam: 'std', crew: 'sure' }, bess: { hours: 4, cell: 'std', crew: 'sure' } };
/** Что продавцы закладывают в проект сами */
export const HABIT = { marat: { panel: 'cheap' }, bekzat: { crew: 'cheap', gap: 'tight' }, hanna: { mount: 'track', gap: 'wide' }, larisa: { gear: 'used' }, daniyar: {}, olzhas: {} };
export const plain = (t, seller) => { const p = { ...PLAIN[t] }, h = HABIT[seller] || {}; for (const k in h) if (k in p) p[k] = h[k]; return p; };

/** Доля накопителя при станции: 30 % мощности */
const STORE = .3, KWH = .14;
/** Итог всех выбранных вариантов. at: { wind, slope } в этой точке */
export function build(t, cfg, at) { const r = { c: 1, e: 1, o: 1, t: 1, risk: 0 }; if (!PARTS[t]) return r; const w = at?.wind ?? .6;
  for (const G of PARTS[t]) { const o = G.o[cfg?.[G.k] ?? PLAIN[t][G.k]]; if (!o) continue; let { c = 1, e = 1 } = o; const v = cfg?.[G.k];
    if (G.k === 'tower') e = v === 'low' ? .90 + .07 * w : v === 'high' ? 1.135 - .09 * w : 1;
    if (G.k === 'rotor') { e = v === 'short' ? .90 + .095 * w : v === 'long' ? 1.15 - .12 * w : 1; if (v === 'long' && w > .68) r.o *= 1.7; if (v === 'short') r.o *= .92; }
    if (G.k === 'mount' && v === 'track' && (at?.slope || 0) > .16) c += .07;
    if (o.store) c += STORE * o.store * KWH * .9 / COST[t].usd;
    r.c *= c; r.e *= e; r.o *= o.o || 1; r.t *= o.t || 1; r.risk += o.risk || 0; } return r; }

// ——— как станция ведёт себя на рынках ———
const FIRM = { ccgt: 1, coal: .95, nuc: 1, chp: .9, hydro: .6, solar: 0, wind: 0, bess: .8 }, FLEX = { ccgt: .12, coal: .06, nuc: 0, chp: .05, hydro: .45, bess: .5, solar: 0, wind: 0 }, DEV = { solar: .16, wind: .24 };
const memo = new Map();
/** firm: доля мощности, за готовность которой платят; flex: сколько может отдать на балансирующий рынок; dev: ошибка прогноза */
export function traits(a) { const c = a.cfg || {}, key = a.tech + '|' + (a.mode || '') + '|' + (c.mount || '') + (c.stor || 0) + (c.turb || '') + (c.gear || '') + (c.dam || '') + (c.hours || '') + (c.cell || '') + (c.panel || '') + (c.boil || ''); let r = memo.get(key); if (r) return r;
  const t = a.tech, h = +(c.stor || 0); r = { firm: FIRM[t] || 0, flex: FLEX[t] || 0, dev: DEV[t] || 0, gas: 1, dec: 0, life: 0, cf: 1, shift: 0, hours: +(c.hours || 4), prof: t === 'solar' ? c.mount || 'fix' : t };
  if (h) { r.firm += h === 4 ? .22 : .10; r.dev *= h === 4 ? .3 : .5; r.shift = h * STORE / (t === 'solar' ? 5 : 9); }
  if (t === 'ccgt') { const s = PARTS.ccgt[0].o[c.turb || 'std']; r.gas = s.gas || 1; r.flex += s.flex || 0; if (a.mode === 'peak') { r.cf = .46; r.flex += .70; } if (c.gear === 'used') r.life = -9; }
  if (t === 'coal') r.gas = PARTS.coal[0].o[c.boil || 'std'].gas || 1;
  if (t === 'hydro' && c.dam === 'run') { r.firm = .3; r.flex = .15; }
  if (t === 'bess') { r.firm = { 2: .42, 4: .8, 6: .95 }[r.hours]; r.cf = r.hours / 4 * (r.hours === 6 ? .97 : 1); if (a.mode === 'peak') { r.flex = .95; r.cf *= .35; } if (c.cell === 'cheap') r.dec = .015; }
  if (t === 'solar' && c.panel === 'cheap') r.dec = .005; memo.set(key, r); return r; }
export const effCf = a => a.cf * traits(a).cf;
export const MODES = { ccgt: { base: ['Работать весь день', 'Продаём энергию на оптовом рынке, сжигаем много газа'], peak: ['Держать в резерве', 'Включаемся вечером и по команде диспетчера. Газа меньше, доход с балансирующего рынка'] }, bess: { base: ['Торговать временем', 'Заряжаемся дёшево, продаём в вечерний пик'], peak: ['Держать в резерве', 'Ждём команды диспетчера, зарабатываем на чужих отклонениях'] } };

// ——— сутки ———
const DAY = [.80, .76, .74, .73, .76, .84, .95, 1.03, 1.05, 1.02, .99, .97, .95, .94, .95, .98, 1.05, 1.16, 1.31, 1.39, 1.35, 1.22, 1.05, .90];
const bell = (m, w) => Array.from({ length: 24 }, (_, h) => { const x = (h + .5 - m) / w; return Math.abs(x) >= 1 ? 0 : Math.pow(Math.cos(x * Math.PI / 2), 1.3); });
const flat = f => Array.from({ length: 24 }, (_, h) => f(h));
export const PROF = { fix: bell(12.8, 6.4), ew: bell(12.8, 7.4).map((v, h) => Math.min(.74, v * 1.25) * (Math.abs(h - 12.3) < 2 ? .92 : 1)), track: bell(12.8, 7.3).map(v => Math.min(.86, v * 1.55)), wind: flat(h => 1 + .16 * Math.cos((h - 2) / 24 * Math.PI * 2)), hydro: flat(h => h > 15 && h < 23 ? 1.5 : .78), ccgt: flat(h => h > 5 ? 1 : .15), chp: flat(h => 1 + .08 * Math.cos((h - 7) / 12 * Math.PI)), coal: flat(h => h > 5 && h < 24 ? 1.06 : .8), nuc: flat(() => 1), city: DAY };
const SUN = PROF.fix, EVE = flat(h => h > 16 && h < 23 ? 1 - Math.abs(h - 19.5) / 5 : 0);
const wavg = (p, w) => { let a = 0, b = 0; for (let h = 0; h < 24; h++) { a += p[h] * w[h]; b += w[h]; } return a / b; };
/** Состояние трёх рынков. add: станции, которые ещё не работают, но будут */
export function market(S, add, all) { let noon = 0, dev = 0, flex = 8 + S.demand * .045, store = 0, od = 0, of = 0; const see = a => { if (a.tech === 'line') return; const q = traits(a); if (a.tech === 'solar') noon += a.mw * (a.cf / .21) * (q.prof === 'fix' ? .74 : q.prof === 'ew' ? .56 : .66) * (1 - q.shift); const dv = a.mw * a.cf * q.dev, fl = a.mw * q.flex; dev += dv; flex += fl * .52; if (a.owner === 0) { od += dv; of += fl; } store += a.tech === 'bess' ? a.mw * q.hours / 4 : a.mw * .3 * (+(a.cfg?.stor) || 0) / 4; }; for (const a of S.assets) if (all || a.left <= 0) see(a); if (add) see(add);
  const D = S.demand, k = clamp(noon / D * .95, 0, .82), st = clamp(store / D * 2.4, 0, .85); let p = DAY.map((v, h) => (v * (1 - k * SUN[h]) + k * .30 * EVE[h] - 1) * (1 - st) + 1); const m = p.reduce((a, b) => a + b) / 24; p = p.map(v => Math.max(.04, v / m));
  const s = [...p].sort((a, b) => b - a), av = (a, b) => s.slice(a, b).reduce((x, y) => x + y, 0) / (b - a), sp = n => Math.max(.05, av(0, n) - av(24 - n, 24) / .87);
  return { p, kp: { fix: wavg(p, PROF.fix), ew: wavg(p, PROF.ew), track: wavg(p, PROF.track), wind: wavg(p, PROF.wind), hydro: wavg(p, PROF.hydro), chp: 1.10, coal: wavg(p, PROF.coal), nuc: 1, ccgt: av(0, 18), peak: av(0, 8), top: av(0, 4) }, sp: { 2: sp(2), 4: sp(4), 6: sp(6) }, bal: clamp((dev * 1.5 + D * .03) / flex, .12, 1.6), sf: clamp(1 - 1.5 * store / D, .15, 1), cap: clamp(1 + (D / S.supply - .93) * 1.9, .72, 1.5), noon: k, dev, flex, net: od > .01 ? clamp(1 - of / (od * 3 + 1), .15, 1) : 1 }; }
/** Плата за мощность, млн ₸ за МВт в месяц: 1,065 в 2024 году, для потребителей 1,56 в 2026-м */
export const capPrice = (S, I = S.I) => 1.4 * Math.pow(I, .9) * (S.mkt?.cap ?? 1);
/** Цена энергии сейчас, ₸ за кВт·ч */
export const hourPrice = (S, h) => { const a = Math.floor(h) % 24, f = h - Math.floor(h); return S.price * (S.mkt.p[a] * (1 - f) + S.mkt.p[(a + 1) % 24] * f); };
/** Средняя цена, которую получает станция, в долях от рынка */
export function capture(S, a) { const M = S.mkt, q = traits(a); if (a.tech === 'bess') return M.sp[q.hours]; let k = a.tech === 'ccgt' ? a.mode === 'peak' ? M.kp.peak : M.kp.ccgt : M.kp[q.prof]; if (q.shift) k = k * (1 - q.shift) + M.kp.top * q.shift * .88; return k; }
export { FX0 };
