import { createMemoryHistory } from "@tanstack/react-router";
import { expect, test } from "vitest";

import { getRouter } from "../src/router";

// GitHub Pages also serves the home page file at these addresses, and hydration must still find the home route.
test.each(["/", "/index.html", "/index"])("%s is read as the home page", (path) => {
    const router = getRouter();
    router.update({ ...router.options, history: createMemoryHistory({ initialEntries: [path] }) });
    expect(router.latestLocation.pathname).toBe("/");
});
