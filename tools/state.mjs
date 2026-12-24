// Сохранение на заданном месяце для проверки экранов: node tools/state.mjs <месяц> <зерно> <файл> [стиль]
import fs from 'node:fs'; import { play } from './bot.mjs'; import { Game } from '../src/core/game.js';
const [, , m, seed, out] = process.argv; const real = Game.prototype.step; Game.prototype.step = function () { if (this.S.m >= +m) { fs.writeFileSync(out, JSON.stringify(this.S)); process.exit(0); } return real.call(this); }; play(+seed, { chk: 1, lev: .6, hurdle: 2, res: .03, line: 1, ppa: 1 });
