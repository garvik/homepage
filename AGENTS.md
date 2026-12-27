# Notes for agents

A one-page personal site. Stack, commands and deploys are in [README.md](README.md).

## Rules

- Name files and folders in kebab-case, unless a tool or convention requires another pattern, such as `AGENTS.md`, `__root.tsx` or `pnpm-lock.yaml`.
- Write functional TypeScript: pure functions, `const`, and new values instead of mutation. Keep mutation at the edges, where a library such as three.js or the DOM requires it. Prefer plain functions and objects to classes.
- Use `async`/`await`. No `.then`/`.catch` chains, and no `void` to silence a promise.
- No comments by default. If code seems to need one, make the code self-descriptive instead, with better names or structure.
- `main` only changes through pull requests, enforced by a GitHub ruleset. Don't push unless the owner asks. Merging to `main` deploys the site once GitHub Pages is set up.
- Keep the text, links, colours and layout as they are unless the owner asks for a change.
- Don't write tests for trivial things, static text or small visual details. Check those by looking at the page.
- Test our own code. Don't test third-party library behaviour that the library is expected to test itself.
- Add dependencies at their latest stable version.

## Gotchas

- `src/route-tree.gen.ts` is generated. Don't edit it by hand, but do commit it.
- GitHub Pages serves `404.html` at any unknown URL, so that page must not load the app script.
