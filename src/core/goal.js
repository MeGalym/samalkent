// Победы: считаем каждый месяц, показываем всегда, объявляем один раз.
import { TECH } from '../data/tables.js';
import { WAYS, NEED, HOLD, TITLES } from '../data/goals.js';
const cl = v => v < 0 ? 0 : v > 1 ? 1 : v;
export const Goal = {
  /** Доля энергии долины: наша или соперника */
  share(i = 0, clean) { const S = this.S, D = Math.max(1, S.demand); if (!i) return this.avg(clean) / D; return S.assets.filter(a => a.owner === i && a.left <= 0 && a.tech !== 'line' && a.tech !== 'bess' && (!clean || TECH[a.tech].clean)).reduce((s, a) => s + a.mw * a.cf * (1 - this.curt(a)), 0) / D; },
  /** Кого из соперников можно купить раньше других */
  prey() { const S = this.S; return this.rv().map(i => ({ i, nav: S.rivals[i].nav })).sort((a, b) => a.nav - b.nav)[0] || null; },
  /** Четыре пути: p от 0 до 1 */
  ways() { const S = this.S, V = this.score(), W = S.wins, h = S.hold, r = this.rank(), L = this.share(), C = this.share(0, 1), nl = NEED.light(S), nc = NEED.clean(S), took = S.fl.took || 0, P = this.prey();
    const o = { cap: { p: cl(V / this.D.goal) * (r === 1 ? 1 : .97), V, r }, light: { p: cl(L / nl) * .85 + h.light / HOLD * .15, v: L, need: nl, h: h.light }, clean: { p: (S.gres !== 'on' ? .2 : 0) + cl(C / nc) * .65 + h.clean / HOLD * .15, v: C, need: nc, h: h.clean, off: S.gres !== 'on' }, one: { p: Math.min(1, (took + (P && took < 2 ? Math.min(.9, this.nav() / P.nav / 2) : 0)) / 2), n: took, P } };
    return Object.keys(WAYS).map(k => ({ k, ...o[k], done: W[k] || 0, p: W[k] ? 1 : Math.min(.99, o[k].p) })); },
  best() { return this.ways().filter(w => !w.done).sort((a, b) => b.p - a.p)[0] || null; },
  goal0() { const S = this.S; S.wins ??= {}; S.hold ??= { light: 0, clean: 0 }; },
  goalStep() { const S = this.S, h = S.hold, go = (k, ok) => { h[k] = ok ? Math.min(HOLD, h[k] + 1) : Math.max(0, h[k] - 1); if (ok && h[k] === 1 && !S.wins[k]) this.news(`${WAYS[k].n}: доля набрана, осталось продержаться год`, 'goal'); }; go('light', this.share() >= NEED.light(S)); go('clean', S.gres !== 'on' && this.share(0, 1) >= NEED.clean(S));
    const ok = { cap: this.score() >= this.D.goal && this.rank() === 1, light: h.light >= HOLD, clean: h.clean >= HOLD, one: (S.fl.took || 0) >= NEED.one() }; for (const k in ok) if (ok[k] && !S.wins[k]) { S.wins[k] = S.m; this.ct('win'); this.news(`Победа: ${WAYS[k].n.toLowerCase()}`, 'goal'); this.push({ kind: 'win', k }); } },
  /** Чем кончилась партия: первая из побед решает, какая это история */
  outcome() { const S = this.S, k = Object.keys(S.wins).sort((a, b) => S.wins[a] - S.wins[b])[0]; return !k ? null : k === 'cap' ? S.gres !== 'on' ? 'legend' : 'shark' : k; },
  title4() { const S = this.S, v = this.score() / this.D.goal, n = ['bankrupt', 'fired'].includes(S.over) ? 0 : TITLES.filter(t => v >= t[0]).length - 1 + Object.keys(S.wins).length; return TITLES[Math.max(0, Math.min(TITLES.length - 1, n))][1]; },
};
