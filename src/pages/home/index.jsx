import { FiArrowRight, FiCode, FiLayers, FiMonitor } from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const highlights = [
    {
        title: "Small, focused builds",
        description:
            "Each mini project is designed to explore a clear idea or interaction without the weight of a large application.",
        icon: FiLayers,
    },
    {
        title: "Interfaces you can explore",
        description:
            "Projects are built as working web experiences, with attention to layout, responsive behavior, and useful details.",
        icon: FiMonitor,
    },
    {
        title: "Learning through code",
        description:
            "The collection is a place to practice React and JavaScript, try ideas, and keep the resulting examples easy to revisit.",
        icon: FiCode,
    },
];

const Home = () => (
    <div className={styles.page}>
        <div className={styles.container}>
            <section className={styles.hero} aria-labelledby="home-title">
                <p className={styles.eyebrow}>A GROWING COLLECTION OF REACT BUILDS</p>
                <h1 className={styles.title} id="home-title">
                    Small projects. Practical ideas. Built with React.
                </h1>
                <p className={styles.lead}>
                    React Mini Projects brings small, focused web projects together in one
                    place. Each build starts with an idea and turns it into a working
                    interface that is simple to explore and useful to learn from.
                </p>
                <p className={styles.description}>
                    The collection is created by Ashish Ranjan as a hands-on space to practice
                    React and JavaScript, shape interface ideas, and build experience one
                    project at a time. As it grows, each mini project will have its own purpose,
                    interactions, and implementation to explore.
                </p>
                <NavLink className={styles.aboutLink} to="/about">
                    <span>About the creator</span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </section>

            <section className={styles.collection} aria-labelledby="collection-title">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>THE COLLECTION</p>
                    <h2 className={styles.sectionTitle} id="collection-title">
                        What this project is about
                    </h2>
                    <p className={styles.sectionDescription}>
                        This is more than a list of demos. It is a growing record of ideas being
                        tested, interfaces being refined, and practical skills being built through
                        small, complete pieces of work.
                    </p>
                </div>

                <div className={styles.highlightGrid}>
                    {highlights.map(({ title, description, icon: Icon }) => (
                        <article className={styles.highlightCard} key={title}>
                            <span className={styles.highlightIcon} aria-hidden="true">
                                <Icon />
                            </span>
                            <h3 className={styles.highlightTitle}>{title}</h3>
                            <p className={styles.highlightDescription}>{description}</p>
                        </article>
                    ))}
                </div>
            </section>

            <section className={styles.foundation} aria-labelledby="foundation-title">
                <div>
                    <p className={styles.eyebrow}>PROJECT FOUNDATION</p>
                    <h2 className={styles.sectionTitle} id="foundation-title">
                        A shared home for every build
                    </h2>
                    <p className={styles.sectionDescription}>
                        The site uses React and Vite, with shared navigation, separate routes,
                        responsive styling, and a light or dark theme that remembers your choice.
                        This foundation keeps the collection consistent while each project can
                        focus on its own idea.
                    </p>
                </div>
                <div className={styles.statusNote}>
                    <span className={styles.statusLabel}>CURRENT STATUS</span>
                    <p>
                        The collection is just getting started. Its shared site foundation is in
                        place, and individual mini projects will be added as they are developed.
                    </p>
                </div>
            </section>
        </div>
    </div>
);

export default Home;
