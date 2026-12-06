import { FiMail } from "react-icons/fi";
import styles from "./styles.module.css";

const PrivacyPolicy = () => (
    <div className={styles.page}>
        <article className={styles.container}>
            <header className={styles.header}>
                <p className={styles.eyebrow}>LEGAL</p>
                <h1 className={styles.title}>Privacy Policy</h1>
                <p className={styles.updated}>Last updated: December 6, 2026</p>
                <p className={styles.intro}>
                    This page explains what information this website uses and how it is
                    handled. The site is a collection of React project demos and profile links.
                </p>
            </header>

            <div className={styles.content}>
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Information this site uses</h2>
                    <p className={styles.text}>
                        The site does not currently provide user accounts, contact forms, or
                        direct payment processing. It does not currently use analytics or
                        advertising trackers.
                    </p>
                    <p className={styles.text}>
                        Your selected color theme is saved in your browser&apos;s local storage
                        so it can be restored when you return. This preference stays in your
                        browser and can be removed by clearing this site&apos;s stored data.
                    </p>
                    <p className={styles.text}>
                        The hosting and delivery services used to make the website available
                        may process technical request information under their own privacy
                        terms.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>External websites</h2>
                    <p className={styles.text}>
                        This site links to third-party websites and support services. When you
                        follow one of those links, that service&apos;s privacy policy and terms
                        apply to your activity there.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Changes to this policy</h2>
                    <p className={styles.text}>
                        This policy may be updated when the site&apos;s features or data practices
                        change. The date at the top indicates the latest revision.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>Contact</h2>
                    <p className={styles.text}>
                        For questions about this policy, contact Ashish Ranjan at
                        {" "}
                        <a className={styles.email} href="mailto:ash.ranjan09@gmail.com">
                            <FiMail aria-hidden="true" />
                            ash.ranjan09@gmail.com
                        </a>
                        .
                    </p>
                </section>
            </div>
        </article>
    </div>
);

export default PrivacyPolicy;
