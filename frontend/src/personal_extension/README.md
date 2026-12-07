# Personal Extension

This folder is a first-party, personal-only workspace inside the app source.

It mirrors the core frontend architecture so personal features stay organized
without mixing directly into shared product folders.

## Structure

- `components/lego_blocks/*` for reusable UI blocks.
- `components/orchestrators/*Orch.tsx` for page/feature state wiring.
- `services/lego_blocks/*` for reusable service primitives/integrations.
- `services/orchestrators/*Orch.ts` for workflow service composition.
- `pages/*` for route-level page wrappers.

## Current Feature

- Route: `/personal-tools`
- UI orchestrator: `components/orchestrators/PersonalToolsOrch.tsx`
- Service workflow: `services/orchestrators/headingAssignmentOrch.ts`
- First tool: heading assignment exporter for markdown files with vault-persisted dropdown presets
- Route: `/webull`
- UI orchestrator: `components/orchestrators/WebullOrch.tsx`
- Service workflow: `services/orchestrators/webullOverallOrch.ts`
- Subtab layout: vertical left rail (stacked subtabs)
- First subtab: `Overall` (loads Webull account list data)
- Runtime note: `Overall` currently calls Webull through Electron main-process IPC (renderer/browser CORS-safe).

## Private tabs (separate private repos)

Some tabs live in private repos cloned into gitignored folders here. The public
app finds each one through an `import.meta.glob` loader and leaves the tab out
when the folder is missing.

- `thinkingspace-personal/` — F9 Gaps/Noticed/Study/Sim (`anuragrpatil23/Thinking-Space-Personal`), loaded by `units/privatePersonalBlock.ts`.
- `realestate/` — Real Estate tab on the rail, route `/real-estate` (`lseyon011/Thinking-Space-Personal`), loaded by `units/privateRealEstateBlock.ts`. Setup: `git clone https://github.com/lseyon011/Thinking-Space-Personal.git realestate`.
- `realestate/renovation.tsx` — Renovation tab (10709 Trophy Cv: Research / Design / Execution), route `/renovation`, loaded by `units/privateRenovationBlock.ts`. Its notes live in Drive, never in a repo.
- `realestate/homeFinance.tsx` — Home Finance tab (10709 Trophy Cv long-term money plan: Overview / Research / Ownership structure / Financial execution), route `/home-finance`, loaded by `units/privateHomeFinanceBlock.ts`. Its notes live in Drive (`real-property/home-finance/`), never in a repo.

## Environment

Set these optional route/runtime values in your frontend env file (for example `frontend/.env.local`):

- `VITE_WEBULL_BASE_URL` (optional, defaults to `https://api.webull.com`)
- `VITE_WEBULL_OPENAPI_BASE_URL` (optional, defaults to `https://us-openapi-alb.uat.webullbroker.com`)
- `VITE_WEBULL_ACCOUNT_LIST_PATH` (optional, override account-list route if your account uses a non-default path)
- `VITE_WEBULL_ACCOUNT_BALANCE_PATH` (optional)
- `VITE_WEBULL_ACCOUNT_POSITIONS_PATH` (optional)
- `VITE_WEBULL_MARKET_SNAPSHOT_PATH` (optional)
- `VITE_WEBULL_MARKET_QUOTES_PATH` (optional)
- `VITE_WEBULL_QUOTE_SYMBOLS` (optional CSV, default: `SPY,QQQ,AAPL,TSLA,NVDA`)

Webull app key/secret are no longer read from env. Enter them in `Settings > Webull`; Electron stores them in encrypted device storage.

## Notes

- Registration is currently static in `frontend/src/App.tsx`.
- Keep file naming aligned with project standards (`*Block`, `*Orch`).
