# Notes for agents

A one-page personal site. Stack, commands and deploys are in [README.md](README.md).

## Rules

- Name files and folders in kebab-case, unless a tool or convention requires another pattern, such as `AGENTS.md`, `__root.tsx` or `pnpm-lock.yaml`.
- Write functional TypeScript:
    - Pure functions: the same arguments give the same result, with no effect on the surroundings.
    - Immutable data: `const`, and a new value instead of changing an existing one.
    - Explicit dependencies: pass time, randomness, network and configuration as arguments.
    - Side effects at the edges: logic computes, and a thin outer layer reads and writes.
    - Compose small functions: `map`, `filter` and `reduce` instead of loops, and plain functions and objects instead of classes.
    - Make invalid states unrepresentable: a discriminated union instead of several optional fields.
    - Local mutation that is invisible outside the function is fine when performance or a library, such as three.js or the DOM, requires it.
- Name functions and methods with verbs, such as `buildSwitch` or `getRouter`. React components are the exception: name them with nouns.
- Use `async`/`await`. No `.then`/`.catch` chains, and no `void` to silence a promise.
- No comments by default. If code seems to need one, make the code self-descriptive instead, with better names or structure.
- `main` only changes through pull requests, enforced by a GitHub ruleset. Don't push unless the owner asks. Merging to `main` deploys the site once GitHub Pages is set up.
- Keep the text, links, colours and layout as they are unless the owner asks for a change.
- Test what a user does or sees, and what would otherwise fail silently (such as `/index.html` showing "Page not found" instead of the home page, or `404.html` loading the app script).
    - Before adding a test, name the problem a user would notice without it. If there is none, or another test already catches it, don't add the test.
    - Test through the entry points the app itself uses. Never export an internal helper only to test it.
    - Don't test implementation details, such as re-renders, DOM identity, element counts or how state is stored.
- Don't write tests for trivial things, static text or small visual details. Check those by looking at the page.
- Test our own code. Don't test third-party library behaviour that the library is expected to test itself.
- Add dependencies at their latest stable version.

## Gotchas

- `src/route-tree.gen.ts` is generated. Don't edit it by hand, but do commit it.
- GitHub Pages serves `404.html` at any unknown URL, so that page must not load the app script.
