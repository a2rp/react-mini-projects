import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { NavLink, useLocation } from "react-router-dom";
import routeConfig from "../../data/routes.json";
import styles from "./styles.module.css";

const projectRoutes = routeConfig.filter(({ kind }) => kind === "project");

const ProjectNavigation = () => {
    const { pathname } = useLocation();
    const currentPath = pathname.replace(/\/+$/, "") || "/";
    const currentIndex = projectRoutes.findIndex(({ path }) => path === currentPath);

    if (currentIndex === -1 || projectRoutes.length === 0) return null;

    const previousProject = projectRoutes[(currentIndex - 1 + projectRoutes.length) % projectRoutes.length];
    const nextProject = projectRoutes[(currentIndex + 1) % projectRoutes.length];

    return (
        <nav className={styles.projectNavigation} aria-label="Project navigation" data-project-navigation>
            <div className={styles.list}>
                <NavLink
                    className={`${styles.link} ${styles.previous}`}
                    to={previousProject.path}
                    aria-label={`Previous app: ${previousProject.label}`}
                >
                    <FiArrowLeft aria-hidden="true" />
                    <span className={styles.linkText}>
                        <span className={styles.direction}>Previous app</span>
                        <span className={styles.title}>
                            {previousProject.navLabel || previousProject.label}
                        </span>
                    </span>
                </NavLink>
                <span
                    className={styles.position}
                    aria-label={`Project ${currentIndex + 1} of ${projectRoutes.length}`}
                >
                    <span>{String(currentIndex + 1).padStart(2, "0")}</span>
                    <span className={styles.positionDivider}>/</span>
                    <span>{String(projectRoutes.length).padStart(2, "0")}</span>
                </span>
                <NavLink
                    className={`${styles.link} ${styles.next}`}
                    to={nextProject.path}
                    aria-label={`Next app: ${nextProject.label}`}
                >
                    <span className={styles.linkText}>
                        <span className={styles.direction}>Next app</span>
                        <span className={styles.title}>
                            {nextProject.navLabel || nextProject.label}
                        </span>
                    </span>
                    <FiArrowRight aria-hidden="true" />
                </NavLink>
            </div>
        </nav>
    );
};

export default ProjectNavigation;