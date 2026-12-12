# personal_extension

Code that is for one person, kept apart from the shared product folders. Four things live here.

| Folder | What it is | Who owns it |
|---|---|---|
| `components/`, `services/`, `pages/` | **F9**: the owner's market workspace (the `/webull` route), public code | this repository |
| `thinkingspace-personal/` | the owner's private views (Gaps, Study, Sim, si-research, …) | its own private repository, cloned here; ignored by this one |
| `starter-tabs/` | sample **personal tabs**: working tabs to copy from; shown by the dev server, or when Settings → Developer → "Show sample tabs" is on | this repository |
| `my-tabs/` | a person's own **personal tabs** | their own repository, cloned here; ignored by this one |

## Personal tabs

To build or change one, follow `.claude/skills/build-personal-tab/SKILL.md`. Everything about
them is in `docs/personal-tabs/`. In short: a tab is one folder with a `tab.tsx`; the app finds
it on disk, gives it a rail icon and a route, and nothing outside the folder is edited.

## F9

- Route `/webull`; frame and state in `components/lego_blocks/integrations/WebullWorkspaceBlock.tsx`,
  loaded by `components/orchestrators/WebullOrch.tsx`.
- It is drawn in the general workspace frame and sidebar (`WorkspaceShellBlock`,
  `WorkspaceSidebarBlock`) and from the general visual parts (`WorkspacePartsBlock.tsx`); personal
  tabs use the same ones. Nothing general is kept under an F9 name: what is left in
  `components/lego_blocks/units/` is about markets (price charts, ticker logos, the Feed's
  chart colours in `feedPastelsBlock.ts`).
- Webull calls go through Electron main-process IPC. The app key and secret are entered in
  Settings → Webull and kept encrypted on the device, never in a file here.
- Optional route overrides (`VITE_WEBULL_*`) are read from the frontend env file; the code
  that reads each one is the reference for its name and default.

## Private tabs (separate private repos)

Some tabs live in private repos cloned into gitignored folders here. The public
app finds each one through an `import.meta.glob` loader and leaves the tab out
when the folder is missing.

- `thinkingspace-personal/` — F9 Gaps/Noticed/Study/Sim (`anuragrpatil23/Thinking-Space-Personal`), loaded by `units/privatePersonalBlock.ts`.
- `realestate/` — Real Estate tab on the rail, route `/real-estate` (`lseyon011/Thinking-Space-Personal`), loaded by `units/privateRealEstateBlock.ts`. Setup: `git clone https://github.com/lseyon011/Thinking-Space-Personal.git realestate`.
- `realestate/renovation.tsx` — Renovation tab (10709 Trophy Cv: Research / Design / Execution), route `/renovation`, loaded by `units/privateRenovationBlock.ts`. Its notes live in Drive, never in a repo.
- `realestate/homeFinance.tsx` — Home Finance tab (10709 Trophy Cv long-term money plan: Overview / Research / Ownership structure / Financial execution), route `/home-finance`, loaded by `units/privateHomeFinanceBlock.ts`. Its notes live in Drive (`real-property/home-finance/`), never in a repo.

## si-research and the boards

si-research (in the private folder) runs in the same shared frame and sidebar as F9. The
pieces its boards and panels were built from are general and live at the app level:
the canvas (`components/orchestrators/FreeformCanvasOrch.tsx`), and in
`components/lego_blocks/units/ui/` the board sheet, board page, linked board, palette and hand
font, inspector, record panel and markdown text. The private folder keeps only what is about
research records or gaps, and passes its data to those pieces.

## The private folder

Public code reaches `thinkingspace-personal/` only through
`components/lego_blocks/units/privatePersonalBlock.ts`, which looks each entry point up on disk
(`import.meta.glob`). When the folder is absent the lookups find nothing and those views are
simply left out, so the app starts without it. **Never import from `thinkingspace-personal/`
directly**: that breaks the app for everyone who does not have the folder.

## Rules

- Same layering and naming as the rest of the app (`docs/contracts/CODE-ARCHITECTURE.md`).
- A piece more than one tab could use does not belong here under a feature's name: it goes in
  the shared folders under a general name, and into the kit.
