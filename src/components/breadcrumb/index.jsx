import { FiChevronRight, FiHome } from "react-icons/fi";
import { NavLink, useLocation } from "react-router-dom";
import styles from "./styles.module.css";

const legalPageNames = {
    "/legal/privacy-policy": "Privacy Policy",
    "/legal/terms-of-use": "Terms of Use",
    "/legal/disclaimer": "Disclaimer",
};

const projectNames = {
    "password-generator-strength-validator": "Password Generator & Strength Validator",
};

const formatProjectName = (slug) => {
    if (projectNames[slug]) return projectNames[slug];
    const name = slug
        .split(/[-_]+/)
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

    return name || "Mini Project";
};

const getBreadcrumbItems = (pathname) => {
    const normalizedPath = pathname.replace(/\/+$/, "") || "/";

    if (normalizedPath === "/" || normalizedPath === "/home") {
        return [{ label: "Home" }];
    }

    if (normalizedPath === "/about") {
        return [{ label: "Home", to: "/home" }, { label: "About" }];
    }

    if (normalizedPath === "/projects") {
        return [{ label: "Home", to: "/home" }, { label: "Projects" }];
    }

    if (legalPageNames[normalizedPath]) {
        return [
            { label: "Home", to: "/home" },
            { label: "Legal" },
            { label: legalPageNames[normalizedPath] },
        ];
    }

    if (normalizedPath.startsWith("/projects/")) {
        const projectSlug = normalizedPath.slice("/projects/".length).split("/")[0];
        return [
            { label: "Home", to: "/home" },
            { label: "Projects" },
            { label: formatProjectName(projectSlug) },
        ];
    }

    return [{ label: "Home", to: "/home" }, { label: "Page not found" }];
};

const Breadcrumb = () => {
    const { pathname } = useLocation();
    const items = getBreadcrumbItems(pathname);

    return (
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <ol className={styles.list}>
                {items.map(({ label, to }, index) => {
                    const isCurrentPage = index === items.length - 1;

                    return (
                        <li className={styles.item} key={`${label}-${index}`}>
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
        </nav>
    );
};

export default Breadcrumb;