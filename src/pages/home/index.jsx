import {
    FiArrowRight,
    FiArrowUpRight,
    FiCode,
    FiGrid,
    FiLayers,
    FiMonitor,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import heroArtwork from "../../assets/project-heroes/home-hero.webp";
import routeConfig from "../../data/routes.json";
import styles from "./styles.module.css";

const projectCount = routeConfig.filter(
    ({ navigation }) => navigation === "project",
).length;

const highlights = [
    {
        title: "Small, focused builds",
        description:
            "Each mini project explores one clear idea or interaction without the weight of a large application.",
        icon: FiLayers,
    },
    {
        title: "Interfaces you can explore",
        description:
            "Working web experiences with thoughtful layouts, responsive behavior, and useful details.",
        icon: FiMonitor,
    },
    {
        title: "Learning through code",
        description:
            "A place to practice React and JavaScript, try ideas, and keep examples easy to revisit.",
        icon: FiCode,
    },
];

const Home = () => (
    <div className={styles.page}>
        <div className={styles.container}>
            <section className={styles.hero} aria-labelledby="home-title">
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}>
                        <span className={styles.eyebrowIcon} aria-hidden="true">
                            <FiGrid />
                        </span>
                        A GROWING COLLECTION OF REACT BUILDS
                    </p>
                    <h1 className={styles.title} id="home-title">
                        <span className={styles.titleLine}>Small projects.</span>
                        <span className={styles.titleLine}>Practical ideas.</span>
                        <span className={styles.titleLine + " " + styles.titleAccent}>
                            Built with React.
                        </span>
                    </h1>
                    <p className={styles.lead}>
                        Explore a growing set of small, working interfaces. Discover the
                        details behind each interaction and build your React skills one
                        project at a time.
                    </p>
                    <div className={styles.heroActions}>
                        <NavLink className={styles.heroLink + " " + styles.primaryLink} to="/projects">
                            <FiLayers aria-hidden="true" />
                            <span>Explore projects</span>
                            <FiArrowUpRight aria-hidden="true" />
                        </NavLink>
                        <NavLink className={styles.heroLink + " " + styles.secondaryLink} to="/about">
                            <FiCode aria-hidden="true" />
                            <span>About the creator</span>
                            <FiArrowRight aria-hidden="true" />
                        </NavLink>
                    </div>
                    <ul className={styles.heroMeta} aria-label="Collection details">
                        <li>
                            <FiGrid aria-hidden="true" />
                            <span>{projectCount} projects</span>
                        </li>
                        <li>
                            <FiCode aria-hidden="true" />
                            <span>React and JavaScript</span>
                        </li>
                        <li>
                            <FiLayers aria-hidden="true" />
                            <span>Made to explore</span>
                        </li>
                    </ul>
                </div>

                <div className={styles.heroVisual}>
                    <span className={styles.visualGlow} aria-hidden="true" />
                    <img
                        className={styles.heroArtwork}
                        src={heroArtwork}
                        alt="A colorful collage of interface cards with a waveform, code symbol, weather tile, checklist, and chart."
                        fetchPriority="high"
                    />
                    <div className={styles.visualCaption}>
                        <span className={styles.visualIcon} aria-hidden="true">
                            <FiMonitor />
                        </span>
                        <span className={styles.visualCaptionText}>
                            <strong>Ideas made interactive</strong>
                            <span>Explore one build at a time</span>
                        </span>
                        <FiArrowUpRight className={styles.captionArrow} aria-hidden="true" />
                    </div>
                </div>
            </section>

            <section className={styles.collection} aria-labelledby="collection-title">
                <div className={styles.sectionHeading}>
                    <p className={styles.eyebrow}>
                        <FiLayers aria-hidden="true" />
                        THE COLLECTION
                    </p>
                    <h2 className={styles.sectionTitle} id="collection-title">
                        What this project is about
                    </h2>
                    <p className={styles.sectionDescription}>
                        This is more than a list of demos. It is a growing record of ideas
                        being tested, interfaces being refined, and practical skills being
                        built through small, complete pieces of work.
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
                    <p className={styles.eyebrow}>
                        <FiCode aria-hidden="true" />
                        PROJECT FOUNDATION
                    </p>
                    <h2 className={styles.sectionTitle} id="foundation-title">
                        A shared home for every build
                    </h2>
                    <p className={styles.sectionDescription}>
                        The site uses React and Vite, with shared navigation, separate
                        routes, responsive styling, and a light or dark theme that remembers
                        your choice. This foundation keeps the collection familiar while
                        each project focuses on its own idea.
                    </p>
                </div>
                <div className={styles.statusNote}>
                    <span className={styles.statusLabel}>PROJECTS TO EXPLORE</span>
                    <p className={styles.statusCount}>
                        <strong>{projectCount}</strong>
                        <span>{projectCount === 1 ? " project" : " projects"}</span>
                    </p>
                    <p>
                        Each build has its own purpose and interaction, with more ideas
                        added as they are developed.
                    </p>
                </div>
            </section>
        </div>
    </div>
);

export default Home;
