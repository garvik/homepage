import { createRouter } from "@tanstack/react-router";

import { routeTree } from "./routeTree.gen";

export function getRouter() {
    return createRouter({
        routeTree,
        rewrite: {
            // GitHub Pages serves the home page at /index.html and /index too.
            input: ({ url }) => {
                url.pathname = url.pathname.replace(/^\/index(\.html)?$/, "/");
                return url;
            },
        },
    });
}

declare module "@tanstack/react-router" {
    interface Register {
        router: ReturnType<typeof getRouter>;
    }
}
