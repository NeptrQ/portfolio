# Portfolio

Personal portfolio for Japanese employers. SvelteKit + TypeScript + Tailwind, deployed on Cloudflare Workers.

## Commands

| Command          | What it does                   |
| ---------------- | ------------------------------ |
| `npm run dev`    | Start dev server               |
| `npm run lint`   | Prettier check + ESLint        |
| `npm run format` | Auto-format with Prettier      |
| `npm run check`  | TypeScript / Svelte type check |
| `npm run build`  | Production build               |
| `npm run deploy` | Build and deploy to Cloudflare |

## Workflow

1. Create a GitHub Issue for each task.
2. Branch (`feat/<name>`), commit, open a Pull Request that says `Closes #<issue>`.
3. CI runs lint, check and build. Merge when green.

## Deploy

Run `npx cf login` once, then `npm run deploy`.
