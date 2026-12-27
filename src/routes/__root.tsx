import { createRootRoute, HeadContent, Outlet, Scripts, useMatch } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { NotFound } from "../components/not-found";

import "../styles.css";

function RootDocument({ children }: { children: ReactNode }) {
    const isServedAtUnknownUrls = useMatch({ from: "/404", shouldThrow: false }) !== undefined;

    return (
        <html lang="en">
            <head>
                <HeadContent />
            </head>
            <body>
                {children}
                {!isServedAtUnknownUrls && <Scripts />}
            </body>
        </html>
    );
}

export const Route = createRootRoute({
    head: () => ({
        meta: [
            { charSet: "utf-8" },
            { name: "viewport", content: "width=device-width, initial-scale=1" },
            { title: "Mike · Full-stack developer" },
            { name: "description", content: "Full-stack developer working with ASP.NET Core and React." },
        ],
        links: [{ rel: "icon", href: "/favicon.ico" }],
    }),
    shellComponent: RootDocument,
    component: Outlet,
    notFoundComponent: NotFound,
});
