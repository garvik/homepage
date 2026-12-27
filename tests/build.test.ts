import { existsSync, readdirSync, readFileSync } from "node:fs";

import { expect, test } from "vitest";

const read = (f: string) => readFileSync(`dist/client/${f}`, "utf8");
const css = () =>
    readdirSync("dist/client/assets")
        .filter((f) => f.endsWith(".css"))
        .map((f) => read(`assets/${f}`))
        .join("\n");

test("home page is prerendered", () => {
    const html = read("index.html");
    for (const text of [
        "<title>MC</title>",
        "Mike",
        "Full-stack developer",
        "ASP.NET Core MVC",
        "👋",
        "https://www.linkedin.com/in/-cichy/",
        "https://github.com/garvik",
        "/favicon.ico",
    ])
        expect(html).toContain(text);
});

test("static extras exist", () => {
    expect(existsSync("dist/client/favicon.ico")).toBe(true);
    expect(read("404.html")).toMatch(/href="\/"/);
});

test("hand fades in with CSS alone", () => {
    expect(css()).toContain("@keyframes");
    expect(read("index.html")).not.toMatch(/opacity:\s*0/);
});

// GitHub Pages serves 404.html at any unknown URL, where hydrating it would fail.
test("404 page does not load the app, so it never hydrates", () => {
    expect(read("404.html")).not.toContain(`type="module"`);
});

test("styles are built by Tailwind with the site's theme", () => {
    const built = css();
    expect(built).toContain("tailwindcss v4");
    for (const value of ["#23d18b", "#1e1e1e", "65ch"]) expect(built).toContain(value);
});
