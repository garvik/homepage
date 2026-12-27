import { createRootRoute, HeadContent, Outlet, Scripts, useMatch } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { NotFound } from "../components/NotFound";

import "../styles.css";

export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=1" },
            { title: "MC" },
        ],
        links: [{ rel: "icon", href: "/favicon.ico" }],
    }),
    shellComponent: RootDocument,
    component: Outlet,
    notFoundComponent: NotFound,
});

function RootDocument({ children }: { children: ReactNode }) {
    // The 404 page stays static: it is served at URLs the client router would not match it to.
    const isStatic404 = useMatch({ from: "/404", shouldThrow: false }) !== undefined;

    return (
        <html lang="en">
            <head>
                <HeadContent />
            </head>
            <body>
                {children}
                {!isStatic404 && <Scripts />}
            </body>
        </html>
    );
}
