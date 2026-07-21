# Sessions

## 2026-07-21

- Initialized `package.json` via `npm init -y` (name `coin-cli`, main `index.js`).
- Refactored `index.js` (CoinGecko top-coins CLI) into focused ES modules, output unchanged:
  - `src/api.js` — `fetchTopCoins` (fetch + error handling against CoinGecko markets endpoint)
  - `src/format.js` — `formatPrice`, `formatChange` helpers
  - `src/table.js` — `printTable` (builds rows, calls `console.table`)
  - `index.js` — now just `main()`, wiring `fetchTopCoins` → `printTable`
- Changed `package.json` `"type"` from `commonjs` to `module` to support the new `import`/`export` syntax.
- No new dependencies added; verified with `node index.js` that table output is identical to pre-refactor.
