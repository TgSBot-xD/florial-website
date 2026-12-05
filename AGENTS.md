# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## Project design decisions

- The site is an informational landing page for FLORIAL, not an online store.
- Keep the visual system calm, minimal, spacious, and information-rich only through scrolling.
- Use a warm off-white background, subtle low-contrast texture, graphite text, and one muted terracotta accent.
- Use the layered FLORIAL logo from the selected visual target.
- Phone calls, WhatsApp, and map routes are the primary conversion actions.
- The paint-match request is a secondary flow that prepares a WhatsApp message; the site stores no request data.
- Use local photographs sourced from the previous florial02.ru site; do not hotlink them.
