import { defineConfig } from "oxlint";

export default defineConfig({
    plugins: ["typescript", "react", "jsx-a11y", "unicorn", "oxc"],
    categories: {
        correctness: "error",
        suspicious: "warn",
    },
    rules: {
        "react/react-in-jsx-scope": "off",
    },
    ignorePatterns: ["dist", "src/route-tree.gen.ts"],
});
