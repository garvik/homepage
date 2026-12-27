import { createFileRoute } from "@tanstack/react-router";

import { Footer } from "../components/footer";
import { Main } from "../components/main";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
    return (
        <div
            className="flex min-h-screen flex-col items-center justify-center bg-bg py-20 text-primary"
            data-theme="dark"
        >
            <Main />
            <Footer />
        </div>
    );
}
