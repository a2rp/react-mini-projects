import { useMemo, useState } from "react";
import {
    FiArrowRight,
    FiColumns,
    FiKey,
    FiList,
    FiMessageSquare,
    FiSearch,
    FiStar,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const projects = [
    {
        title: "Password Generator & Strength Validator",
        description:
            "Create a secure password with options for length and character types, then check its strength as you edit it.",
        path: "/projects/password-generator-strength-validator",
        icon: FiKey,
        tags: ["Security", "Forms", "Validation"],
    },
    {
        title: "Accordions",
        description:
            "Organize expandable content into an accessible accordion with clear open and close states.",
        path: "/projects/accordions",
        icon: FiList,
        tags: ["Interaction", "Accessible UI"],
    },
    {
        title: "Star Ratings",
        description:
            "Collect a rating with an interactive star control that supports keyboard input and helpful feedback.",
        path: "/projects/star-ratings",
        icon: FiStar,
        tags: ["Input", "Interaction"],
    },
    {
        title: "Custom Tabs",
        description:
            "Switch between compact content panels with a tab interface designed for mouse and keyboard use.",
        path: "/projects/custom-tabs",
        icon: FiColumns,
        tags: ["Navigation", "Accessible UI"],
    },
    {
        title: "Modals",
        description:
            "Explore focused dialogs for information, confirmation, and short forms with accessible close behavior.",
        path: "/projects/modals",
        icon: FiMessageSquare,
        tags: ["Dialogs", "Interaction", "Accessible UI"],
    },
];

const PAGE_SIZE = 2;

const Projects = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const filteredProjects = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        if (!query) return projects;

        return projects.filter(({ title, description, tags }) =>
            (title + " " + description + " " + tags.join(" ")).toLowerCase().includes(query),
        );
    }, [searchQuery]);

    const pageCount = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
    const activePage = Math.min(currentPage, pageCount);
    const pageProjects = filteredProjects.slice(
        (activePage - 1) * PAGE_SIZE,
        activePage * PAGE_SIZE,
    );
    const firstResult = filteredProjects.length ? (activePage - 1) * PAGE_SIZE + 1 : 0;
    const lastResult = Math.min(activePage * PAGE_SIZE, filteredProjects.length);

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
                <div className={styles.results} aria-live="polite">
                    Showing {firstResult}-{lastResult} of {filteredProjects.length} projects
                </div>
            </section>

            {pageProjects.length > 0 ? (
                <>
                    <ul className={styles.grid} role="list">
                        {pageProjects.map(({ title, description, path, icon: Icon, tags }, index) => {
                            const projectNumber = (activePage - 1) * PAGE_SIZE + index + 1;

                            return (
                                <li className={styles.card} key={path}>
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
