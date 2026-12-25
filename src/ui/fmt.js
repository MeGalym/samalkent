import { MONTHS } from '../data/tables.js'; const nb = '\u00A0'; export const NB = nb;
const f = (v, d) => { const s = Math.abs(v).toFixed(d).split('.'); s[0] = s[0].replace(/\B(?=(\d{3})+$)/g, nb); const t = s.join(','); return (v < 0 && /[1-9]/.test(t) ? '−' : '') + t; };
export const num = f;
/** Чем показывать деньги: тенге или доллары по сегодняшнему курсу */
export const cur = { usd: 0, fx: 447 };
/** Деньги приходят в млн ₸ */
export const money = (v, plus) => { if (cur.usd) v /= cur.fx; const a = Math.abs(v), s = a >= 999500 ? f(v / 1e6, 2) + nb + 'трлн' : a >= 99950 ? f(v / 1000, 0) + nb + 'млрд' : a >= 999.5 ? f(v / 1000, 1) + nb + 'млрд' : a >= 9.95 || a < .05 ? f(v, 0) + nb + 'млн' : cur.usd && a < 1 ? f(v, 2) + nb + 'млн' : f(v, 1) + nb + 'млн'; return (plus && v > (cur.usd ? .001 : .5) ? '+' : '') + s + nb + (cur.usd ? '$' : '₸'); };
/** Цена киловатт-часа */
export const prc = v => cur.usd ? f(v / cur.fx * 100, 1) + nb + '¢' : f(v, 1) + nb + '₸';
/** Для графиков капитала: во что перевести миллиарды тенге и как подписать */
export const big = () => cur.usd ? { k: 1000 / cur.fx, d: 0, s: 'млн', u: 'млн' + nb + '$' } : { k: 1, d: 1, s: 'млрд', u: 'млрд' + nb + '₸' };
export const usdm = v => '$' + f(v, 2) + nb + 'млн';
export const pct = (v, d = 0) => f(v, d) + nb + '%'; export const mw = v => f(v, 0) + nb + 'МВт'; export const kwh = v => f(v, 1) + nb + '₸/кВт·ч';
export const plural = (n, a, b, c) => { const m = Math.abs(n) % 100, k = m % 10; return m > 10 && m < 20 ? c : k === 1 ? a : k > 1 && k < 5 ? b : c; };
export const months = n => n + nb + plural(n, 'месяц', 'месяца', 'месяцев'); export const years = n => n % 1 ? f(n, 1) + nb + 'года' : n + nb + plural(n, 'год', 'года', 'лет');
export const MON = ['январь', 'февраль', 'март', 'апрель', 'май', 'июнь', 'июль', 'август', 'сентябрь', 'октябрь', 'ноябрь', 'декабрь'], MONS = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
export const MONG = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'], dateG = m => MONG[m % 12] + nb + (2027 + (m / 12 | 0));
export const date = m => MON[m % 12] + nb + (2027 + (m / 12 | 0)), dateS = m => MONS[m % 12] + nb + (2027 + (m / 12 | 0));
/** Стройка кончится у самого финала: сказать об этом до сделки */
export const tardy = (m, mon) => { const left = MONTHS - m - mon; return left >= 24 ? '' : left > 0 ? `Заработает за ${months(left)} до конца партии: окупиться не успеет` : 'До конца партии станция открыться не успеет'; };
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
