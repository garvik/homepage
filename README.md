# About

Just a humble homepage 🤷.

It's mostly a playground for some tech I wanted to check: [TanStack Start](https://tanstack.com/start) (prerendered to
static files), React, Tailwind CSS, Vite, Vitest, oxlint and oxfmt.

## Development

Needs Node 26 and pnpm.

```sh
pnpm install
pnpm dev
```

| Command          | What it does                                       |
| ---------------- | -------------------------------------------------- |
| `pnpm build`     | Writes the static site to `dist/client`            |
| `pnpm test`      | Runs the Vitest tests                              |
| `pnpm lint`      | oxlint and a formatting check                      |
| `pnpm format`    | Formats with oxfmt                                 |
| `pnpm typecheck` | `tsc --noEmit`                                     |

## Deploys

Every push to `main` runs the [Deploy workflow](.github/workflows/deploy.yml): lint, typecheck, build, test, then
publish `dist/client` to GitHub Pages. Pull requests run the same checks without deploying.
