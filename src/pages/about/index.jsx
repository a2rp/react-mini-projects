import { FiArrowRight, FiCode, FiMapPin } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const About = () => (
    <div className={styles.page}>
        <div className={styles.container}>
            <section className={styles.hero} aria-labelledby="about-title">
                <div className={styles.intro}>
                    <p className={styles.eyebrow}>ABOUT ME</p>
                    <h1 className={styles.title} id="about-title">
                        Hi, I&apos;m Ashish Ranjan.
                    </h1>
                    <p className={styles.lead}>
                        I build practical web apps with React and secure APIs with Node.js,
                        Express, and MongoDB.
                    </p>
                    <p className={styles.description}>
                        This site is a growing collection of small React projects, built to
                        practice ideas and turn them into useful, working interfaces.
                    </p>
                    <NavLink className={styles.homeLink} to="/home">
                        <span>Explore the projects</span>
                        <FiArrowRight aria-hidden="true" />
                    </NavLink>
                </div>

                <figure className={styles.profileCard}>
                    <img
                        className={styles.profileImage}
                        src={import.meta.env.BASE_URL + "profile.png"}
                        alt="Ashish Ranjan"
                        width="480"
                        height="600"
                    />
                    <figcaption className={styles.profileCaption}>
                        <span className={styles.profileName}>Ashish Ranjan</span>
                        <span className={styles.profileRole}>Full-stack developer</span>
                    </figcaption>
                </figure>
            </section>

            <section className={styles.details} aria-label="More about Ashish">
                <article className={styles.detailCard}>
                    <span className={styles.detailIcon} aria-hidden="true">
                        <FiCode />
                    </span>
                    <div>
                        <h2 className={styles.detailTitle}>What I work with</h2>
                        <p className={styles.detailText}>
                            I enjoy building across the stack and learning through hands-on
                            projects.
                        </p>
                        <ul className={styles.skillList} role="list">
                            <li>React</li>
                            <li>JavaScript</li>
                            <li>Node.js</li>
                            <li>Express</li>
                            <li>MongoDB</li>
                        </ul>
                    </div>
                </article>

                <article className={styles.detailCard}>
                    <span className={styles.detailIcon} aria-hidden="true">
                        <FiMapPin />
                    </span>
                    <div>
                        <h2 className={styles.detailTitle}>Based in</h2>
                        <p className={styles.detailText}>
                            Bengaluru, India. Always learning and building something new.
                        </p>
                    </div>
                </article>
            </section>
        </div>
    </div>
);

export default About;