import { FiArrowUpRight, FiChevronRight, FiGithub, FiHome } from "react-icons/fi";
import { NavLink, useLocation } from "react-router-dom";
import routeConfig from "../../data/routes.json";
import styles from "./styles.module.css";

const homeRoute = routeConfig.find(({ component }) => component === "Home");
const projectIndexRoute = routeConfig.find(({ navigation }) => navigation === "projectIndex");
const fallbackRoute = routeConfig.find(({ kind }) => kind === "fallback");

const getBreadcrumbItems = (pathname) => {
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";
    const currentRoute = routeConfig.find(({ path }) => path === normalizedPath);

    if (currentRoute?.breadcrumbHome || currentRoute?.component === "Home") {
        return [{ label: currentRoute.label }];
    }

    if (!currentRoute || currentRoute.kind === "fallback") {
        return [{ label: homeRoute.label, to: homeRoute.path }, { label: fallbackRoute.label }];
    }

    const items = [{ label: homeRoute.label, to: homeRoute.path }];

    if (currentRoute.breadcrumbParentPath) {
        const parentRoute = routeConfig.find(
            ({ path }) => path === currentRoute.breadcrumbParentPath,
        );
        if (parentRoute) items.push({ label: parentRoute.label, to: parentRoute.path });
    } else if (currentRoute.breadcrumbSection) {
        items.push({ label: currentRoute.breadcrumbSection });
    }

    if (currentRoute.path === projectIndexRoute.path) {
        items.push({ label: currentRoute.label });
    } else if (currentRoute.component !== "Home") {
        items.push({ label: currentRoute.label });
    }

    return items;
};

const Breadcrumb = () => {
    const { pathname } = useLocation();
    const items = getBreadcrumbItems(pathname);
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";
    const currentRoute = routeConfig.find(({ path }) => path === normalizedPath);
    const sourceUrl = currentRoute?.sourcePath
        ? `https://github.com/a2rp/react-mini-projects/tree/main/${currentRoute.sourcePath}`
        : null;

    return (
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <div className={styles.row}>
                <ol className={styles.list}>
                    {items.map(({ label, to }, index) => {
                        const isCurrentPage = index === items.length - 1;

                        return (
                            <li className={styles.item} key={label + "-" + index}>
                                {index > 0 && (
                                    <FiChevronRight className={styles.separator} aria-hidden="true" />
                                )}
                                {to ? (
                                    <NavLink className={styles.link} to={to} end>
                                        {index === 0 && <FiHome aria-hidden="true" />}
                                        <span>{label}</span>
                                    </NavLink>
                                ) : (
                                    <span
                                        className={isCurrentPage ? styles.current : styles.section}
                                        aria-current={isCurrentPage ? "page" : undefined}
                                    >
                                        {label}
                                    </span>
                                )}
                            </li>
                        );
                    })}
                </ol>
                {sourceUrl && (
                    <a
                        className={styles.sourceLink}
                        href={sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${currentRoute.label} source code on GitHub`}
                    >
                        <FiGithub aria-hidden="true" />
                        <span>View code</span>
                        <FiArrowUpRight className={styles.sourceArrow} aria-hidden="true" />
                    </a>
                )}
            </div>
        </nav>
    );
};

export default Breadcrumb;
