import { useMemo, useState } from "react";
import {
    FiArrowRight,
    FiActivity,
    FiColumns,
    FiCode,
    FiCopy,
    FiClock,
    FiCloud,
    FiGithub,
    FiCamera,
    FiFileText,
    FiKey,
    FiLayers,
    FiList,
    FiMessageSquare,
    FiMusic,
    FiSearch,
    FiSun,
    FiType,
    FiStar,
    FiTarget,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import routeConfig from "../../data/routes.json";
import styles from "./styles.module.css";

const projectIcons = {
    FiColumns,
    FiCode,
    FiCopy,
    FiClock,
    FiCloud,
    FiGithub,
    FiCamera,
    FiFileText,
    FiKey,
    FiLayers,
    FiList,
    FiMessageSquare,
    FiMusic,
    FiStar,
    FiSun,
    FiType,
    FiActivity,
    FiSearch,
    FiTarget,
};

const heroImageAssets = import.meta.glob("./*/images/*hero.webp", {
    eager: true,
    import: "default",
    query: "?url",
});
const heroImagesByProject = Object.fromEntries(
    Object.entries(heroImageAssets).map(([assetPath, imageUrl]) => [
        assetPath.split("/")[1],
        imageUrl,
    ]),
);
const projects = routeConfig
    .filter(({ kind }) => kind === "project")
    .map((project) => ({
        ...project,
        title: project.label,
        icon: projectIcons[project.icon],
        heroImage: heroImagesByProject[project.sourcePath.split("/").at(-1)],
    }));

const Projects = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(2);

    const filteredProjects = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return projects;

        return projects.filter(({ title, description, tags }) =>
            (title + " " + description + " " + tags.join(" ")).toLowerCase().includes(query),
        );
    }, [searchQuery]);

    const pageCount = Math.max(1, Math.ceil(filteredProjects.length / pageSize));
    const activePage = Math.min(currentPage, pageCount);
    const pageProjects = filteredProjects.slice(
        (activePage - 1) * pageSize,
        activePage * pageSize,
    );
    const firstResult = filteredProjects.length ? (activePage - 1) * pageSize + 1 : 0;
    const lastResult = Math.min(activePage * pageSize, filteredProjects.length);

    const changePage = (page) => {
        setCurrentPage(page);
        document.querySelector("[data-projects-heading]")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    return (
        <div className={styles.page}>
            <section className={styles.intro} aria-labelledby="projects-title">
                <p className={styles.eyebrow}>THE PROJECT LIBRARY</p>
                <div className={styles.introRow}>
                    <div>
                        <h1 className={styles.title} id="projects-title" data-projects-heading>
                            Mini projects
                        </h1>
                        <p className={styles.description}>
                            Browse small React builds focused on useful interface patterns and
                            practical frontend skills.
                        </p>
                    </div>
                    <label className={styles.search}>
                        <FiSearch aria-hidden="true" />
                        <span className={styles.visuallyHidden}>Search projects</span>
                        <input
                            type="search"
                            placeholder="Search projects..."
                            value={searchQuery}
                            onChange={(event) => {
                                setSearchQuery(event.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </label>
                </div>
                <div className={styles.resultsBar}>
                    <p className={styles.results} aria-live="polite">
                        Showing {firstResult}-{lastResult} of {filteredProjects.length} projects
                    </p>
                    <label className={styles.pageSize}>
                        <span>Cards per page</span>
                        <select value={pageSize} onChange={(event) => {
                            setPageSize(Number(event.target.value));
                            setCurrentPage(1);
                        }}>
                            {[2, 4, 6, 8, 10, 12].map((count) => (
                                <option value={count} key={count}>{count}</option>
                            ))}
                        </select>
                    </label>
                </div>
            </section>

            {pageProjects.length > 0 ? (
                <>
                    <ul className={styles.grid} role="list">
                        {pageProjects.map(({ title, description, path, icon: Icon, tags, sourcePath, heroImage }) => {
                            const projectNumber = Number(sourcePath?.match(/(\d{3})-/)?.[1] ?? 0);

                            return (
                                <li className={styles.card} key={path} style={{ "--card-art": `url("${heroImage}")` }}>
                                    <div className={styles.cardTop}>
                                        <span className={styles.iconWrap}>
                                            <Icon aria-hidden="true" />
                                        </span>
                                        <span className={styles.projectNumber}>
                                            {String(projectNumber).padStart(2, "0")}
                                        </span>
                                    </div>
                                    <h2 className={styles.cardTitle}>{title}</h2>
                                    <p className={styles.cardDescription}>{description}</p>
                                    <ul className={styles.tags} aria-label={title + " topics"} role="list">
                                        {tags.map((tag) => (
                                            <li className={styles.tag} key={tag}>{tag}</li>
                                        ))}
                                    </ul>
                                    <NavLink className={styles.cardLink} to={path}>
                                        <span>Explore project</span>
                                        <FiArrowRight aria-hidden="true" />
                                    </NavLink>
                                </li>
                            );
                        })}
                    </ul>

                    {pageCount > 1 && (
                        <nav className={styles.pagination} aria-label="Project pages">
                            <button
                                className={styles.pageButton}
                                type="button"
                                onClick={() => changePage(activePage - 1)}
                                disabled={activePage === 1}
                            >
                                Previous
                            </button>
                            <div className={styles.pageNumbers}>
                                {Array.from({ length: pageCount }, (_, index) => index + 1).map((page) => (
                                    <button
                                        className={styles.pageNumber + " " + (page === activePage ? styles.pageNumberActive : "")}
                                        type="button"
                                        key={page}
                                        aria-label={"Go to page " + page}
                                        aria-current={page === activePage ? "page" : undefined}
                                        onClick={() => changePage(page)}
                                    >
                                        {page}
                                    </button>
                                ))}
                            </div>
                            <button
                                className={styles.pageButton}
                                type="button"
                                onClick={() => changePage(activePage + 1)}
                                disabled={activePage === pageCount}
                            >
                                Next
                            </button>
                        </nav>
                    )}
                </>
            ) : (
                <div className={styles.emptyState}>
                    <span className={styles.emptyIcon}><FiSearch aria-hidden="true" /></span>
                    <h2>No projects found</h2>
                    <p>Try another search term to find a project.</p>
                </div>
            )}
        </div>
    );
};

export default Projects;
