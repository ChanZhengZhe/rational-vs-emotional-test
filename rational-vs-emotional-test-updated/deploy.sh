#!/usr/bin/env bash
set -e
echo "==> Install deps"
npm install
echo "==> Build & deploy to gh-pages"
npm run deploy
echo "==> Done. Visit: https://ChanZhengZhe.github.io/rational-vs-emotional-test"
