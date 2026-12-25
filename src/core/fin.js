// Кредит на весь фонд, облигации и рейтинг. Всё лежит в S.bn, старые партии получают пустой список.
import { annuity, deposit } from './econ.js'; import { TECH } from '../data/tables.js';
import { RATING, BOND, LINE, GREEN } from '../data/fin.js';
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, r5 = v => Math.floor(v / 500) * 500;
export const Fin = {
  fin0() { const S = this.S; S.bn ??= []; S.fn ??= { mark: 0, last: -99, n: 0, paid: 0 }; },
  /** Долг фонда без кредитов под станции */
  corp() { return (this.S.bn || []).reduce((s, b) => s + b.bal, 0); },
  corpPay() { const S = this.S; return (S.bn || []).reduce((s, b) => s + (b.k === 'line' ? annuity(b.bal, this.lineRate(b), Math.max(1, b.n)) : b.bal * b.rate / 1200), 0); },
  lineRate(b) { return this.S.base + (b ? b.add : LINE.add + this.credit().R.add * .6) + (this.S.md.rate || 0); },
  /** Рейтинг и из чего он сложился. up: помогает или мешает */
  credit() { const S = this.S, all = this.gross() + Math.max(0, S.cash), D = this.debts(), lev = all > 0 ? D / all : 0, inc = Math.max(0, S.cash) * deposit(S) / 1200 + this.live().reduce((s, a) => s + (a.flat || 0), 0) + S.contracts.reduce((s, c) => s + (c.start > S.m ? 0 : c.last || 0), 0), pay = this.mine().reduce((s, a) => s + this.pay(a), 0) + this.corpPay(), cov = pay > 1 ? inc / pay : 9, N = this.nav(), t = this.trust(), old = Math.min(1, S.m / 48);
    const p = [-Math.max(0, lev - .2) * 95 + (lev < .2 ? 6 : 0), pay > 1 ? clamp((cov - 1.35) * 14, -20, 12) : 5, clamp(Math.log2(Math.max(1, N) / (20000 * S.I)) * 8, -16, 26), (t - 50) * .24, -8 + old * 12 - S.fn.mark + (S.md.cred || 0)], s = clamp(46 + p.reduce((a, b) => a + b, 0), 0, 100), i = RATING.findIndex(r => s >= r.s);
    return { s, i, R: RATING[i], next: i ? RATING[i - 1].s - s : 0, lev, cov: pay > 1 ? cov : null, N, t, p, mark: S.fn.mark }; },
  /** Сколько ещё дадут под весь фонд */
  lend(C = this.credit()) { const S = this.S, all = this.gross() + Math.max(0, S.cash); return Math.max(0, r5(Math.min(C.R.cap * C.N - this.corp(), (.72 * all - this.debts()) / .28) * (1 - Math.min(.8, S.crisis * .9)))); },
  /** Почему сейчас нельзя: пустая строка, если можно */
  finWhy(k) { const S = this.S, C = this.credit(); if (k !== 'line') { if (S.crisis > .45) return 'shut'; if (C.N < BOND.from * S.I && !S.bn.some(b => b.k !== 'line')) return 'small'; if (S.m - S.fn.last < BOND.gap) return 'wait'; } if (C.R.cap <= 0) return 'bad'; return this.lend(C) < (k === 'line' ? LINE.min : BOND.min) ? 'full' : ''; },
  /** Какой процент инвесторы считают справедливым */
  fair(k, y = 5, C = this.credit()) { const S = this.S; return S.base * .72 + 2.9 + C.R.add + (y - 3) * .18 - (k === 'green' ? GREEN.off : 0) + (k === 'green' && this.mine().some(a => a.tech === 'coal') ? .7 : 0) + S.crisis * 6 + (S.md.rate || 0); },
  /** Настроение рынка без нашего рейтинга: ставка Нацбанка и кризис */
  mkt4() { return this.S.base * .72 + this.S.crisis * 6; },
  /** Во сколько раз спрос больше выпуска */
  want(k, y, c, sum, C = this.credit()) { return clamp(1 + (c - this.fair(k, y, C)) * .55 + (.5 - sum / Math.max(1, C.N)) * .3, 0, 3.2); },
  borrow(sum) { const S = this.S; if (this.finWhy('line') || sum > this.lend()) return 0; const b = { id: this.id(), k: 'line', bal: sum, sum, add: +(this.lineRate() - S.base - (S.md.rate || 0)).toFixed(2), n: LINE.n, N: LINE.n, m0: S.m }; S.bn.push(b); S.cash += sum; this.ct('line'); this.news(`Взяли кредит на весь фонд: ${Math.round(sum / 100) / 10} млрд ₸`, 'me'); return b; },
  /** Размещение: просим сумму, срок и свой процент, рынок отвечает спросом */
  issue(k, sum, y, c) { const S = this.S; if (this.finWhy(k) || sum > this.lend() || sum < BOND.min) return null; const q = this.want(k, y, c, sum) * this.u(.9, 1.1), got = q >= 1 ? sum : r5(sum * q), fee = Math.max(60, sum * BOND.fee); S.fn.last = S.m; S.cash -= fee; if (got < 1000) { this.news('Облигации не купили: процент показался инвесторам низким', 'bad'); return { q, got: 0, fee }; }
    const n = ++S.fn.n, g = k === 'green', b = { id: this.id(), k, nm: `«Самал-${n}»`, bal: got, sum: got, rate: +c.toFixed(2), n: y * 12, N: y * 12, m0: S.m, mk: +this.mkt4().toFixed(3) }; if (g) { b.green = 1; b.need = got * GREEN.need; b.used = 0; S.rep = clamp(S.rep + 1, 0, 100); S.tr.roza = clamp(S.tr.roza + 2, 0, 100); } S.bn.push(b); S.cash += got; this.ct(g ? 'bgreen' : 'bond'); this.news(`${g ? 'Зелёные облигации' : 'Облигации'} ${b.nm} проданы: ${Math.round(got / 100) / 10} млрд ₸ под ${String(b.rate).replace('.', ',')} %`, 'me'); return { q, got, fee, b }; },
  /** Сколько сейчас стоит выкупить бумагу: выросли ставки в стране, она дешевеет. Свой рейтинг не считаем, чтобы не портить его нарочно */
  bval(b) { if (b.k === 'line') return b.bal; const y = Math.max(3, b.rate + this.mkt4() - b.mk), a = b.bal * b.rate / 1200, i = y / 1200, v = a * (1 - Math.pow(1 + i, -b.n)) / i + b.bal * Math.pow(1 + i, -b.n); return clamp(v, b.bal * .62, b.bal * 1.12); },
  payoff(id) { const S = this.S, b = S.bn.find(x => x.id === id); if (!b) return false; const v = this.bval(b); if (S.cash < v) return false; S.cash -= v; S.bn = S.bn.filter(x => x !== b); this.ct('paid'); this.news(b.k === 'line' ? 'Кредит фонда погашен досрочно' : `Облигации ${b.nm} выкуплены`, 'good'); if (v < b.bal * .97) this.ct('cheap'); return b.bal - v; },
  /** Чистая стройка засчитывается в зелёный отчёт */
  greenUse(a, v) { if (!TECH[a.tech]?.clean || !(v > 0)) return; for (const b of this.S.bn) if (b.green && !b.ok && !b.bad && v > 0) { const x = Math.min(v, b.need - b.used); b.used += x; v -= x; if (b.used >= b.need - 1) { b.ok = this.S.m; this.S.rep = clamp(this.S.rep + 3, 0, 100); this.S.tr.erlan = clamp(this.S.tr.erlan + 2, 0, 100); this.news(`Зелёный отчёт по ${b.nm} принят: деньги ушли в чистые станции`, 'good'); } } },
  finStep() { const S = this.S; S.fn.mark = Math.max(0, S.fn.mark - .35); for (const b of [...S.bn]) { if (b.m0 === S.m) continue;
    if (b.k === 'line') { const r = this.lineRate(b), p = Math.min(annuity(b.bal, r, Math.max(1, b.n)), b.bal * (1 + r / 1200)); b.bal = b.bal * (1 + r / 1200) - p; b.n--; S.cash -= p; this.flow.pay -= p; S.fn.paid += p; if (b.n <= 0 || b.bal < 1) { S.bn = S.bn.filter(x => x !== b); this.ct('paid'); this.news('Кредит фонда выплачен', 'good'); } continue; }
    const c = b.bal * b.rate / 1200; S.cash -= c; this.flow.pay -= c; S.fn.paid += c; b.n--;
    if (b.green && !b.ok && !b.bad && S.m - b.m0 >= GREEN.m) { b.bad = S.m; b.rate += GREEN.fine; S.fn.mark += 10; S.rep = clamp(S.rep - 9, 0, 100); this.news(`Зелёные деньги ${b.nm} не дошли до чистых станций`, 'bad'); this.push({ kind: 'camo', id: b.id }); }
    if (b.n === 6) { this.news(`Через полгода гасить облигации ${b.nm}: ${Math.round(b.bal / 100) / 10} млрд ₸`, 'goal'); if (S.cash < b.bal * 1.6) this.push({ kind: 'due', id: b.id }); }
    if (b.n > 0) continue; if (S.cash < b.bal && !b.late) { b.late = S.m; b.n = 6; b.rate += 4; S.fn.mark += 18; S.rep = clamp(S.rep - 7, 0, 100); for (const k in S.tr) S.tr[k] = clamp(S.tr[k] - 5, 0, 100); this.news(`Не хватило денег погасить ${b.nm}. Инвесторы дали полгода`, 'bad'); this.push({ kind: 'late', id: b.id }); continue; }
    S.cash -= b.bal; S.bn = S.bn.filter(x => x !== b); this.ct('paid'); S.fn.mark = Math.max(0, S.fn.mark - 6); this.news(`Облигации ${b.nm} погашены в срок`, 'good'); } },
};
