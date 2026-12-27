import { createFileRoute } from "@tanstack/react-router";
import { Footer } from "../components/Footer";
import styles from "../components/Layout.module.scss";
import { Main } from "../components/Main";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
    return (
        <div className={styles.container} data-theme="dark">
            <Main />
            <Footer />
        </div>
    );
}
