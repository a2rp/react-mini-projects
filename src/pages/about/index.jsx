import {
    FiArrowRight,
    FiCompass,
    FiLayers,
    FiMapPin,
    FiCode,
} from "react-icons/fi";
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
                        I&apos;m a full-stack developer who enjoys turning practical ideas into
                        useful web experiences.
                    </p>
                    <p className={styles.description}>
                        React Mini Projects is my growing collection of focused apps and
                        experiments. It gives each idea room to become a working project while
                        helping me keep learning, improving, and sharing what I build.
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
                        width="619"
                        height="367"
                    />
                    <figcaption className={styles.profileCaption}>
                        <span className={styles.profileName}>Ashish Ranjan</span>
                        <span className={styles.profileRole}>Full-stack developer</span>
                    </figcaption>
                </figure>
            </section>

            <section className={styles.moreAbout} aria-labelledby="more-about-title">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>THE PERSON AND THE PROJECT</p>
                    <h2 className={styles.sectionTitle} id="more-about-title">
                        Small ideas, built into useful projects.
                    </h2>
                    <p className={styles.sectionIntro}>
                        This collection is a place to practise the full process of making a web
                        app: shaping an idea, building its interface, and polishing the details
                        that make it comfortable to use.
                    </p>
                </div>

                <div className={styles.details}>
                    <article className={styles.detailCard}>
                        <span className={styles.detailIcon} aria-hidden="true">
                            <FiLayers />
                        </span>
                        <div>
                            <h3 className={styles.detailTitle}>What you&apos;ll find here</h3>
                            <p className={styles.detailText}>
                                Each mini project is intended to explore one idea at a time, from
                                everyday interface patterns to small tools that solve a clear
                                problem. The goal is to make each one understandable, usable, and
                                complete enough to share.
                            </p>
                            <p className={styles.detailText}>
                                The shared site foundation is in place, including page routing,
                                navigation, theme persistence, and a consistent layout. Individual
                                projects will be added as they are developed.
                            </p>
                        </div>
                    </article>

                    <article className={styles.detailCard}>
                        <span className={styles.detailIcon} aria-hidden="true">
                            <FiCompass />
                        </span>
                        <div>
                            <h3 className={styles.detailTitle}>How I approach a project</h3>
                            <p className={styles.detailText}>
                                I start with the main task a person should be able to complete, then
                                build that core flow before adding extra features. I refine the
                                layout for different screen sizes and pay attention to clear
                                navigation, useful feedback, and reusable components.
                            </p>
                            <p className={styles.detailText}>
                                When an idea calls for it, I also work on the API and data layer so
                                the project can grow beyond a static interface.
                            </p>
                        </div>
                    </article>

                    <article className={styles.detailCard}>
                        <span className={styles.detailIcon} aria-hidden="true">
                            <FiCode />
                        </span>
                        <div>
                            <h3 className={styles.detailTitle}>Tools I work with</h3>
                            <p className={styles.detailText}>
                                For front-end work, I use React, JavaScript, Vite, React Router, and
                                CSS Modules. For back-end projects, I work with Node.js, Express,
                                and MongoDB to build APIs and handle application data.
                            </p>
                            <ul className={styles.skillList} role="list">
                                <li>React</li>
                                <li>JavaScript</li>
                                <li>Vite</li>
                                <li>React Router</li>
                                <li>CSS Modules</li>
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
                            <h3 className={styles.detailTitle}>Based in Bengaluru</h3>
                            <p className={styles.detailText}>
                                I&apos;m based in Bengaluru, India. I enjoy learning by building,
                                exploring new ideas, and steadily improving the way I make
                                software.
                            </p>
                        </div>
                    </article>
                </div>
            </section>
        </div>
    </div>
);

export default About;