import { defineConfig } from "oxlint";

export default defineConfig({
    plugins: ["typescript", "react", "jsx-a11y", "unicorn", "oxc", "promise"],
    options: { typeAware: true },
    env: { browser: true },
    categories: {
        correctness: "error",
        suspicious: "error",
        pedantic: "error",
        perf: "error",
        style: "error",
        restriction: "error",
        nursery: "error",
    },
    rules: {
        "typescript/no-floating-promises": ["error", { ignoreVoid: false }],
        "typescript/consistent-type-definitions": ["error", "type"],

        "func-style": "off",
        "id-length": "off",
        "no-magic-numbers": "off",
        "no-plusplus": "off",
        "no-ternary": "off",
        "one-var": "off",
        "sort-keys": "off",
        "typescript/explicit-function-return-type": "off",
        "typescript/explicit-module-boundary-types": "off",
        "typescript/prefer-readonly-parameter-types": "off",

        "sort-imports": "off",
        "unicorn/number-literal-case": "off",
        "unicorn/numeric-separators-style": "off",

        "init-declarations": "off",
        "no-undefined": "off",
        "oxc/no-async-await": "off",
        "oxc/no-rest-spread-properties": "off",
        "react/jsx-filename-extension": "off",
        "react/jsx-no-literals": "off",
        "react/jsx-props-no-spreading": "off",
        "react/forbid-component-props": "off",
        "react/react-in-jsx-scope": "off",
        "unicorn/no-null": "off",

        "unicorn/text-encoding-identifier-case": "off",
    },
    overrides: [
        { files: ["src/routes/**"], rules: { "react/only-export-components": "off" } },
        { files: ["src/router.tsx"], rules: { "typescript/consistent-type-definitions": "off" } },
    ],
    ignorePatterns: ["dist", "src/route-tree.gen.ts"],
});
