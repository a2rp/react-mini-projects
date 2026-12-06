import styles from "./styles.module.css";

const Disclaimer = () => (
    <div className={styles.page}>
        <article className={styles.container}>
            <header className={styles.header}>
                <p className={styles.eyebrow}>LEGAL</p>
                <h1 className={styles.title}>Disclaimer</h1>
                <p className={styles.updated}>Last updated: December 6, 2026</p>
                <p className={styles.intro}>
                    React Mini Projects is a personal collection of small web projects,
                    examples, and interactive demos.
                </p>
            </header>

            <div className={styles.content}>
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>For learning and exploration</h2>
                    <p className={styles.text}>
                        The projects are shared for learning, practice, and demonstration.
                        They are provided as available and may contain errors, incomplete
                        features, or outdated information.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Review before use</h2>
                    <p className={styles.text}>
                        Review and test any code or demo before relying on it, especially in a
                        production environment. You are responsible for deciding whether a
                        project meets your requirements and for adapting it to your use case.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>External services</h2>
                    <p className={styles.text}>
                        Links to external websites are provided for convenience. Their content,
                        availability, and practices are controlled by their respective owners.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Contact</h2>
                    <p className={styles.text}>
                        For questions about this disclaimer, contact
                        {" "}
                        <a className={styles.email} href="mailto:ash.ranjan09@gmail.com">
                            ash.ranjan09@gmail.com
                        </a>
                        .
                    </p>
                </section>
            </div>
        </article>
    </div>
);

export default Disclaimer;
