import { useId } from "react";
import { FiCode } from "react-icons/fi";
import styles from "./styles.module.css";

const ReactConcepts = ({ summary, concepts }) => {
    const headingId = useId();

    return (
        <section className={styles.section} aria-labelledby={headingId}>
            <span className={styles.icon} aria-hidden="true"><FiCode /></span>
            <div className={styles.content}>
                <p className={styles.eyebrow}>REACT CONCEPTS IN USE</p>
                <h2 className={styles.title} id={headingId}>What this project practices</h2>
                <p className={styles.summary}>{summary}</p>
                <ul className={styles.concepts}>
                    {concepts.map((concept) => <li key={concept}>{concept}</li>)}
                </ul>
            </div>
        </section>
    );
};

export default ReactConcepts;