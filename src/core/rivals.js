// Корпорации приходят в долину по ходу игры: одна за другой, и каждая следующая крупнее.
import { RIVALS } from '../data/tables.js';
import { unit } from '../data/design.js';
import { START } from '../data/estate.js';
import { COME, LIKES } from '../data/corp.js';
import { SITES, LOTS, HQ, siteR, clamp } from './land.js';
/** Последний месяц, когда ещё может прийти новая корпорация */
const LAST = 150;
/** Офис стоит, если на его месте в старой игре ничего не построено */
export const hqOk = (S, i) => !i || !S.rivals[i]?.away && (i < 4 || !S.assets.some(a => { const q = SITES[a.site]; return q && a.tech !== 'line' && Math.hypot(q.x - HQ[i].x, q.z - HQ[i].z) < HQ[i].r + siteR(a.tech, a.mw) * .7; }));
export const Corp = {
  /** Кто сейчас на рынке и кого игрок уже знает */
  rv() { return RIVALS.map((r, i) => i).filter(i => i && this.S.rivals[i]?.alive); },
  met() { return RIVALS.map((r, i) => i).filter(i => i && this.S.rivals[i] && !this.S.rivals[i].away); },
  /** Сколько корпораций ещё придёт */
  soon() { return this.S.rivals.filter(r => r?.away && r.at < LAST).length; },
  /** В старых сохранениях трое соперников уже на месте, новые придут позже */
  arr0() { const S = this.S, old = S.m > 3 || S.hist.length > 1; RIVALS.forEach((R, i) => { if (!i || S.rivals[i] && !S.rivals[i].away || S.rivals[i]?.at) return; const C = COME[i], at = this.int(...C.at), k = (i - 3) * 7 + 1; S.rivals[i] = { cash: 0, nav: 0, alive: 0, away: 1, mood: 0, m0: old ? Math.max(C.m0, S.m + k) : C.m0, at: old ? Math.max(at, S.m + k + 5) : at }; if (S.rivals[i].at > LAST) S.rivals[i].at = 999; }); },
  arrStep() { const S = this.S; if (S.m >= LAST || S.m - (S.fl.arr ?? -9) < 6 || S.q.length) return; for (const i of RIVALS.keys()) { const r = i && S.rivals[i]; if (!r?.away || S.m < r.m0) continue; if (S.m >= r.at || r.at < 999 && this.score() >= COME[i].v * (this.D.goal / 400000)) this.comeIn(i); return; } },
  comeIn(i) { const S = this.S, r = S.rivals[i], R = RIVALS[i], k = this.D.goal / 400000, cap = i < 4 ? R.cap * Math.pow(1 + R.g * .92, S.m - 3) : clamp(this.score() * .92, COME[i].cap * k, COME[i].cap * k * 1.9); Object.assign(r, { away: 0, alive: 1, nav: cap, cash: cap * .4, mood: 0, m: S.m }); S.fl.arr = S.m;
    for (const k in START.lots) if (START.lots[k] === i && S.lots[k].o === -1 && this.lotOk(k)) Object.assign(S.lots[k], { o: i, m: S.m, eye: null }); for (const k in START.src) if (START.src[k] === i && S.src[k].o === -1) Object.assign(S.src[k], { o: i, m: S.m, eye: null });
    for (const [k, mw, ow, cf] of START.sites) if (ow === i && !this.busy(k)) { const n = 5; S.assets.push({ id: this.id(), site: k, tech: SITES[k].t, mw, cf, opex: 1, curt: 0, left: n, total: n + 9, age: 0, owner: i, name: SITES[k].name, spent: unit(S, SITES[k].t) * mw }); }
    if (i > 3) { for (let n = 0; n < 2; n++) { const f = Object.keys(LOTS).filter(k => this.lotOk(k) && S.lots[k].o === -1 && !S.lots[k].eye && this.lotFor(k, i)); if (!f.length) break; Object.assign(S.lots[this.pick(f)], { o: i, m: S.m }); } this.lotBuild(i) || this.rivalBuild(i); }
    this.remod(); this.news(`${R.co} открывает офис в Самалкенте`, 'riv'); this.push({ kind: 'event', id: 'meet', c: { i } }); this.onRival?.(i); },
  /** Отношение соперника меняется от того, как вы ведёте дела */
  likeStep() { const S = this.S; for (const i of this.rv()) { const r = S.rivals[i], v = r.lk = LIKES[i].like(S, this); r.mood -= Math.sign(r.mood) * Math.min(Math.abs(r.mood), .35); if (v > 0 && r.mood < 42) r.mood += .8; if (v < 0 && r.mood > -38) r.mood -= .75; } },
};
