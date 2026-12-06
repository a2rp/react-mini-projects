import styles from "./styles.module.css";

const Loader = () => (
    <div className={styles.loader} role="status" aria-live="polite" aria-label="Loading">
        <span className={styles.spinner} aria-hidden="true" />
    </div>
);

export default Loader;