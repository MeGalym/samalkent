// Главная кнопка: всегда знает, какое дело сейчас ближе всего. Когда дел нет, предлагает пустить время.
import { TECH, CLIENTS, CHECKS } from '../data/tables.js'; import { SITES } from '../core/land.js'; import { TROUBLE, QUESTS } from '../data/life.js';
import { money, months, num, plural, NB } from './fmt.js'; import { icon } from './icons.js'; import { who } from './deal.js';
const CK = ['res', 'tech', 'law', 'grid'];
export class NextUI {
  constructor(ui) { this.ui = ui; this.no = new Map(); this.all = []; this.el = document.createElement('section'); this.el.className = 'nx'; ui.hud.el.append(this.el);
    Object.assign(ui.h, { nxt: i => this.run(+i || 0), nxf: () => this.skip(), nxl: () => { this.open = !this.open; ui.snd.play('click'); this.draw(); }, nxno: i => { const o = this.all[+i]; if (o) this.no.set(o.k, this.ui.G.S.m + 6); ui.snd.play('click'); this.update(); } });
    document.addEventListener('pointerdown', e => { if (this.open && !this.el.contains(e.target)) { this.open = 0; this.draw(); } }, true); }
  /** Все дела, от срочных к тем, что подождут. rest: на сколько месяцев замолчать, если дело открыли и отложили */
  list() { const ui = this.ui, h = ui.h, G = ui.G, S = G.S, o = [], left = m => Math.max(0, m - S.m), put = (k, w, ic, t, s, go, rest = 3, hot) => { if (!(this.no.get(k) > S.m)) o.push({ k, w, ic, t, s, go, rest, hot }); };
    for (const T of S.tb) if (!T.r && !G.busyWith('fix', T.id)) { const a = S.assets.find(a => a.id === T.a); put('tb' + T.id, 100, 'wrench', `Починить «${a?.name || 'станцию'}»`, `${TROUBLE[T.k].n}, ещё ${left(T.until)}${NB}мес.`, () => h.pop('fix,' + T.id), 1, 1); }
    if (S.hot && !S.hot.on) put('hot' + S.hot.until, 92, 'stopw', 'Вечерний пик', `продать дорого, ещё ${left(S.hot.until)}${NB}мес.`, () => h.hot());
    if (S.cash < 0) put('cash', 90, 'coins', 'Закрыть минус на счету', 'занять денег или продать станцию', () => h.ftab('bank'), 1, 1);
    if (S.wx && !S.wx.prep && S.m < S.wx.m1) { const n = G.wxList().length; if (n) put('wx' + S.wx.m1, 85, 'cloud', 'Встретить непогоду', `на пути ${n} ${plural(n, 'станция', 'станции', 'станций')}`, () => h.wxsee()); }
    if (S.aud?.st === 'on' && G.audBad()) put('aud' + S.aud.m1, 80, 'lens', 'Подготовиться к аудиту', `проверят через ${months(Math.max(1, left(S.aud.m1)))}`, () => ui.panel('audit'));
    for (const d of S.deals) { const n = CK.filter(c => d.checks[c] === 2).length, run = CK.some(c => d.checks[c] === 1), go = () => ui.deal(d.id), l = d.until - S.m; if (run) continue; if (d.first) put(`d${d.id}.${n}`, 70, d.tech, n ? `Решить: «${d.name}»` : `Открыть сделку «${d.name}»`, n ? 'ответ инженеров готов' : 'первая станция фонда', go, 0); else if (n) put(`d${d.id}.${n}`, 68, d.tech, `Решить: «${d.name}»`, `ответ инженеров готов${d.kind === 'own' ? '' : `, ещё ${l}${NB}мес.`}`, go); else if (d.kind === 'own') put('d' + d.id, 60, d.tech, `Начать стройку «${d.name}»`, 'проект ждёт решения', go); else put('d' + d.id, 30 + Math.min(9, (d.promise || 0) / 4), d.tech, `Сделка «${d.name}»`, `${TECH[d.tech].short.toLowerCase()}, ${d.promise ? `обещают ${d.promise}${NB}% в год` : 'тариф ваш'}`, go, 99); }
    const T = S.tn; if (T?.st === 'open' && !T.me) put('tn' + T.c + T.until, 55, 'hammer', 'Конкурс покупателя', `${CLIENTS[T.c].n}, ${num(T.vol)}${NB}МВт`, () => ui.panel('tender'), 2);
    if (!S.dv.cur && G.devOpen().length && G.live().length && S.m >= 5) put('dev', 50, 'bulb', 'Выбрать, что развивать', 'опыт уже копится', () => ui.panel('tree'), 1);
    for (const f of S.offers) { const y = G.ppaWhy(f); if (!y) { put('of' + f.id, 45, 'deal', 'Ответить покупателю', CLIENTS[f.c].n, () => ui.panel('ppa'), 6); break; } }
    for (const q of S.qs) if (q.done) { put('q' + q.id, 40, 'cup', 'Забрать награду', QUESTS[q.k].t, () => h.claim(q.id), 0); break; }
    for (const f of S.fd) if (!G.busyWith('find', f.id)) { put('f' + f.id, 25, 'ask', 'Проверить находку в степи', `ещё ${left(f.until)}${NB}мес.`, () => h.pop('find,' + f.id), 2); break; }
    if (S.fl.bought && !G.ownDeals().length && S.cash > Math.max(4000 * S.I, G.nav() * .22)) put('build', 15, 'crane', 'Построить самому', `свободно ${money(S.cash)}`, () => h.build(), 8);
    return o.sort((a, b) => b.w - a.w).slice(0, 7); }
  /** Чего ждём, пока время стоит */
  wait() { const G = this.ui.G, S = G.S, d = S.deals.find(d => CK.some(c => d.checks[c] === 1)), a = G.mine().filter(a => a.left > 0).sort((a, b) => a.left - b.left)[0]; return d ? `через месяц придёт ответ по «${d.name}»` : a ? `«${a.name}» откроется через ${months(a.left)}` : 'срочных дел нет'; }
  run(i) { const ui = this.ui, o = this.all[i]; this.open = 0; if (!o) return this.skip(); if (o.rest) this.no.set(o.k, ui.G.S.m + o.rest); ui.snd.play('click'); o.go(); this.update(); }
  /** Промотка: месяцы летят, пока не случится что-то, ради чего стоит остановиться */
  skip() { const ui = this.ui; if (ui.ff) { ui.setSpeed(0); return; } const seen = new Set(this.list().map(o => o.k)), G = ui.G; this.open = 0; ui.setSpeed(1); ui.ff = { seen, m: G.S.m, live: G.live().length }; ui.acc = 0; this.update(); }
  look() { const ui = this.ui, G = ui.G, S = G.S, f = ui.ff, n = this.list().find(o => !f.seen.has(o.k) && (o.w >= 40 || o.w >= 30 && this.can(o.k))); if (n || G.live().length > f.live || S.m - f.m >= 12) this.halt(); }
  /** Сделка остановит промотку, только если на неё хватает денег */
  can(k) { const G = this.ui.G, d = G.S.deals.find(d => 'd' + d.id === k); return d && (d.price + d.capex) * .5 < G.S.cash; }
  halt() { this.ui.setSpeed(0); }
  update() { this.all = this.ui.playing ? this.list() : []; if (this.all.length < 2) this.open = 0; this.draw(); }
  draw() { const L = this.all, o = L[0], ui = this.ui, ff = ui.ff, n = L.length - 1, on = ui.playing, h = !on ? '' : ff ? `<div class="nxm go"><button class="nxb" data-a="nxf"><i>${icon('pause', 20)}</i><span><b>Проматываем время</b><small>остановимся на первом событии</small></span></button></div>` : `<div class="nxm ${o ? o.hot ? 'hot' : '' : 'calm'}"><button class="nxb" data-a="nxt:0" title="Клавиша Enter"><i>${icon(o ? o.ic : 'skip', 22)}</i><span><b>${o ? o.t : 'До нового события'}</b><small>${o ? o.s : this.wait()}</small></span></button>${n > 0 ? `<button class="nxc" data-a="nxl" aria-expanded="${!!this.open}" aria-label="Ещё дел: ${n}"><em>ещё </em>${n}</button>` : ''}${o ? `<button class="nxc sk" data-a="nxf" title="Промотать время до нового события, клавиша 4" aria-label="Промотать время до нового события">${icon('skip', 20)}</button>` : ''}</div>${this.open ? `<div class="nxs">${L.slice(1).map((q, i) => `<div><button data-a="nxt:${i + 1}"><i>${icon(q.ic, 18)}</i><span><b>${q.t}</b><small>${q.s}</small></span></button><button class="nxx" data-a="nxno:${i + 1}" title="Напомнить через полгода" aria-label="Отложить">${icon('close', 14)}</button></div>`).join('')}</div>` : ''}`;
    if (h === this.was) return; this.was = h; this.el.innerHTML = h; this.el.classList.toggle('on', !!on); this.ui.hud.fr = 0; }
}
