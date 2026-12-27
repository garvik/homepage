import { createRouter } from "@tanstack/react-router";

import { routeTree } from "./route-tree.gen";

function readIndexFileAsHome({ url }: { url: URL }) {
    const rewritten = new URL(url);
    rewritten.pathname = url.pathname.replace(/^\/index(?:\.html)?$/u, "/");
    return rewritten;
}

export function getRouter() {
    return createRouter({
        routeTree,
        rewrite: { input: readIndexFileAsHome },
    });
}

declare module "@tanstack/react-router" {
    interface Register {
        router: ReturnType<typeof getRouter>;
    }
}
