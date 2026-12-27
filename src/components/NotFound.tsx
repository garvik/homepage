import styles from "./Layout.module.scss";

export function NotFound() {
    return (
        <div className={styles.container} data-theme="dark">
            <p>Page not found.</p>
            <a href="/">Go home</a>
        </div>
    );
}
