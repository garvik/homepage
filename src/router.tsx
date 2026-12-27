import { createRouter } from "@tanstack/react-router";

import { routeTree } from "./route-tree.gen";

export function getRouter() {
    return createRouter({
        routeTree,
        rewrite: { input: readIndexFileAsHome },
    });
}

function readIndexFileAsHome({ url }: { url: URL }) {
    url.pathname = url.pathname.replace(/^\/index(\.html)?$/, "/");
    return url;
}

declare module "@tanstack/react-router" {
    interface Register {
        router: ReturnType<typeof getRouter>;
    }
}
