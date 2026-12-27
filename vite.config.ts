import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
    plugins: [
        tanstackStart({
            router: { generatedRouteTree: "route-tree.gen.ts" },
            pages: [{ path: "/404", prerender: { outputPath: "/404.html" } }],
            prerender: { enabled: true },
        }),
        viteReact(),
        tailwindcss(),
    ],
});
