#!/bin/sh
# Все стили игры одновременно: sh tools/bots.sh [партий] [сложность]
for k in smart baron bold careful blind lazy; do node tools/bot.mjs ${1:-12} $k ${2:-norm} | head -1 & done; wait
