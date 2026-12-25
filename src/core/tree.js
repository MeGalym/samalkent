// Дерево развития. S.dv = { cur, p: {ветка: опыт}, done: {id: месяц}, bank, eu: {id: 1} }
import { TREE, EURO } from '../data/tree.js'; import { TECH } from '../data/tables.js';
export const Tree = {
  /** Старая партия получает опыт прошлых лет, чтобы не начинать с нуля */
  dev0() { const S = this.S; S.dv ??= { cur: null, p: {}, done: {}, eu: {}, bank: S.m > 4 ? Math.round(S.m * 1.4) : 0, old: S.m > 4 ? 1 : 0 }; },
  devMod(m, add) { for (const k in this.S.dv?.done || {}) add(m, TREE[k]?.fx); },
  /** Сколько опыта в месяц и откуда */
  devRate() { const S = this.S, A = this.live().filter(a => a.tech !== 'line'), n = Math.min(2.2, A.length * .16), t = Math.min(1.2, new Set(A.map(a => a.tech)).size * .2), u = (S.sp.uni?.lv || 0) * .15; return { v: 1 + n + t + u, n, t, u }; },
  devNeed(k) { return Math.round(TREE[k].pt * (this.S.dv.eu[k] ? 1 - EURO : 1)); },
  devWhy(k) { const D = this.S.dv; return D.done[k] ? 'done' : (TREE[k].req || []).some(r => !D.done[r]) ? 'req' : ''; },
  devOpen() { return Object.keys(TREE).filter(k => !this.devWhy(k)); },
  /** Сменить цель можно всегда: накопленное по каждой теме остаётся */
  devPick(k) { const D = this.S.dv; if (this.devWhy(k)) return false; D.cur = k; D.p[k] = (D.p[k] || 0) + D.bank; D.bank = 0; this.devTry(); return true; },
  devTry() { const S = this.S, D = S.dv, k = D.cur; if (!k || (D.p[k] || 0) < this.devNeed(k)) return 0; D.bank += D.p[k] - this.devNeed(k); delete D.p[k]; D.done[k] = S.m; D.cur = null; const v = TREE[k].go?.(S, this) || 0; this.remod(); this.ct('dev'); this.news(`Освоили: ${TREE[k].n.toLowerCase()}`, 'good'); this.push({ kind: 'tech', k, v }); return 1; },
  devStep() { const S = this.S, D = S.dv, r = this.devRate().v; for (const k in TREE) if (!D.done[k] && !D.eu[k]) { let ok = 0; try { ok = TREE[k].t(S, this, TECH); } catch {} if (ok) { D.eu[k] = 1; if (S.m > 1) this.news(`Опыт пригодился: «${TREE[k].n}» освоим быстрее`, 'good'); } } if (D.cur) { D.p[D.cur] = (D.p[D.cur] || 0) + r; this.devTry(); } else if (this.devOpen().length) D.bank = Math.max(D.bank, Math.min(16, D.bank + r)); },
};
