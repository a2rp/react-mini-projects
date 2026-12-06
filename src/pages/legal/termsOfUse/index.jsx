import styles from "./styles.module.css";

const TermsOfUse = () => (
    <div className={styles.page}>
        <article className={styles.container}>
            <header className={styles.header}>
                <p className={styles.eyebrow}>LEGAL</p>
                <h1 className={styles.title}>Terms of Use</h1>
                <p className={styles.updated}>Last updated: December 6, 2026</p>
                <p className={styles.intro}>
                    These terms cover your use of React Mini Projects, a personal collection
                    of web project demos and related information.
                </p>
            </header>

            <div className={styles.content}>
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Using the website</h2>
                    <p className={styles.text}>
                        You may browse the site and use its demos for lawful personal or
                        educational purposes. Do not disrupt the website, attempt unauthorized
                        access, or use a demo in a way that harms other people or systems.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Projects and ownership</h2>
                    <p className={styles.text}>
                        Project names, descriptions, and code may have different owners or
                        reuse conditions. Check the license included with the relevant project
                        or repository before copying, modifying, or distributing its code.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Availability and updates</h2>
                    <p className={styles.text}>
                        Projects and site features may change, move, or become unavailable.
                        Demos are provided for exploration and may not be suitable for production
                        use without your own review and testing.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Third-party links</h2>
                    <p className={styles.text}>
                        External websites are operated by their respective owners. Their own
                        terms and policies apply when you use those services.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Contact</h2>
                    <p className={styles.text}>
                        Questions about these terms can be sent to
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

export default TermsOfUse;
