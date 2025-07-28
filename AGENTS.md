<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Fluxline (this repository)

When editing **user-facing copy**, follow **`.cursor/rules/copy-voice.mdc`**: plain language a tech recruiter can follow, with tags and numbers kept accurate. Timeline: `src/lib/walkthroughPlain.ts` ↔ `PLAIN_WALK` in `engine/sim/web/index.html`.

- Browser simulation: `npm run dev` (port 3000).
- Request tester: `python sim/workbench.py` from `engine/` (port 8092).
- Hosted figures come from `engine/sim/figures/hostblock.json`; `src/lib/hosted.test.ts` locks numbers—change JSON only when bench output intentionally moves.
