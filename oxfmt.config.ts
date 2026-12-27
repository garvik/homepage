import { defineConfig } from "oxfmt";

export default defineConfig({
    useTabs: false,
    tabWidth: 4,
    printWidth: 120,
    endOfLine: "lf",
    sortImports: {},
    ignorePatterns: ["dist", "docs", "*.md", "pnpm-lock.yaml", "src/route-tree.gen.ts"],
    overrides: [
        {
            files: ["*.json", "*.jsonc", "*.yaml", "*.yml"],
            options: { tabWidth: 2 },
        },
    ],
});
