import { createFileRoute } from "@tanstack/react-router";

import { ExplodingSwitch } from "../components/exploding-switch";
import { Footer } from "../components/footer";
import { Main } from "../components/main";

function Home() {
    return (
        <div
            className="flex min-h-screen flex-col items-center justify-center bg-bg overflow-x-clip py-20 text-primary"
            data-theme="dark"
        >
            <div className="relative isolate flex w-full max-w-160 flex-col items-center [text-shadow:0_0_6px_var(--color-bg),0_0_3px_var(--color-bg)]">
                <Main />
                <Footer />
                <ExplodingSwitch />
            </div>
        </div>
    );
}

export const Route = createFileRoute("/")({ component: Home });
