import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
    FiArrowRight,
    FiActivity,
    FiArrowUpRight,
    FiChevronDown,
    FiColumns,
    FiCode,
    FiCopy,
    FiClock,
    FiCamera,
    FiFileText,
    FiCloud,
    FiGithub,
    FiGrid,
    FiHome,
    FiLayers,
    FiList,
    FiMenu,
    FiMessageSquare,
    FiMusic,
    FiSearch,
    FiStar,
    FiSun,
    FiTarget,
    FiType,
    FiUser,
    FiX,
} from "react-icons/fi";
import {
    FaCodeBranch,
    FaCodepen,
    FaEnvelope,
    FaFacebook,
    FaGithub,
    FaGlobe,
    FaHandHoldingHeart,
    FaLinkedin,
    FaYoutube,
} from "react-icons/fa";
import { SiBuymeacoffee, SiPatreon } from "react-icons/si";
import { NavLink, useLocation } from "react-router-dom";
import routeConfig from "../../data/routes.json";
import styles from "./styles.module.css";

const navigationIcons = {
    FiActivity,
    FiHome,
    FiUser,
    FiGrid,
    FiLayers,
    FiList,
    FiStar,
    FiColumns,
    FiCode,
    FiCopy,
    FiClock,
    FiCamera,
    FiFileText,
    FiCloud,
    FiGithub,
    FiMessageSquare,
    FiMusic,
    FiSearch,
    FiSun,
    FiTarget,
    FiType,
};

const menuItems = routeConfig
    .filter(({ navigation }) => navigation === "main")
    .map((route) => ({ ...route, icon: navigationIcons[route.icon] }));
const projectMenuItems = routeConfig
    .filter(({ navigation }) => navigation === "project")
    .map((route) => ({
        ...route,
        label: route.navLabel || route.label,
        projectNumber: route.sourcePath?.match(/(\d{3})-/)?.[1] || "",
        icon: navigationIcons[route.icon],
    }));
const projectsRoute = routeConfig.find(({ navigation }) => navigation === "projectIndex");
const homeRoute = routeConfig.find(({ component }) => component === "Home");
const isProjectRoute = (pathname) =>
    projectMenuItems.some(({ path }) => pathname === path || pathname.startsWith(path + "/"));

const profileLinks = [
    { label: "Portfolio", href: "https://www.ashishranjan.net/", icon: FaGlobe },
    { label: "GitHub", href: "https://github.com/a2rp", icon: FaGithub },
    {
        label: "Public repositories",
        href: "https://github.com/a2rp?tab=repositories",
        icon: FaCodeBranch,
    },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/aashishranjan", icon: FaLinkedin },
    { label: "Facebook", href: "https://www.facebook.com/theash.ashish/", icon: FaFacebook },
    { label: "YouTube", href: "https://www.youtube.com/@ashishranjan-ashz", icon: FaYoutube },
    { label: "CodePen", href: "https://codepen.io/ash1198", icon: FaCodepen },
    { label: "Email", href: "mailto:ash.ranjan09@gmail.com", icon: FaEnvelope },
];
const supportLinks = [
    {
        label: "Support page",
        href: "https://a2rp-donation-page.netlify.app/",
        icon: FaHandHoldingHeart,
    },
    {
        label: "Buy Me a Coffee",
        href: "https://buymeacoffee.com/a2rp",
        icon: SiBuymeacoffee,
    },
    { label: "Patreon", href: "https://www.patreon.com/a2rp", icon: SiPatreon },
];

const getLinkSubtext = (href) => {
    if (href.startsWith("mailto:")) return href.slice("mailto:".length);

    const url = new URL(href);
    const hostname = url.hostname.replace(/^www\./, "");
    const pathname = url.pathname.replace(/\/$/, "");

    return `${hostname}${pathname}${url.search}${url.hash}`;
};

const THEME_STORAGE_KEY = "react-mini-projects-theme";

const getInitialTheme = () => {
    try {
        return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
};

const Header = () => {
    const { pathname } = useLocation();
    const ProjectsIcon = navigationIcons[projectsRoute.icon];
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [areProjectsExpanded, setAreProjectsExpanded] = useState(() => isProjectRoute(pathname));
    const [theme, setTheme] = useState(getInitialTheme);

    useLayoutEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);
    const menuButtonRef = useRef(null);
    const closeButtonRef = useRef(null);
    const searchInputRef = useRef(null);
    const drawerRef = useRef(null);

    const normalizedSearchQuery = searchQuery.trim().toLowerCase();
    const matchesSearch = ({ label, navLabel = "", href = "", path = "", projectNumber = "" }) =>
        [label, navLabel, projectNumber, href, path].join(" ").toLowerCase().includes(normalizedSearchQuery);

    const filteredMenuItems = menuItems.filter(matchesSearch);
    const filteredProjectItems = projectMenuItems.filter(matchesSearch);
    const showProjectsGroup =
        matchesSearch(projectsRoute) || filteredProjectItems.length > 0;
    const projectsExpanded = areProjectsExpanded;

    const filteredProfileLinks = profileLinks.filter(matchesSearch);
    const filteredSupportLinks = supportLinks.filter(matchesSearch);

    useEffect(() => {
        setAreProjectsExpanded(isProjectRoute(pathname));
    }, [pathname]);

    useEffect(() => {
        if (!isMenuOpen) return undefined;

        const rootElement = document.documentElement;
        const previousBodyOverflow = document.body.style.overflow;
        const previousRootOverflow = rootElement.style.overflow;
        const previousBodyOverscroll = document.body.style.overscrollBehavior;
        const previousRootOverscroll = rootElement.style.overscrollBehavior;

        document.body.style.overflow = "hidden";
        rootElement.style.overflow = "hidden";
        document.body.style.overscrollBehavior = "none";
        rootElement.style.overscrollBehavior = "none";
        searchInputRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
                return;
            }

            if (event.key !== "Tab") return;

            const focusableElements = drawerRef.current?.querySelectorAll(
                'input:not([disabled]), a[href], button:not([disabled])',
            );
            if (!focusableElements?.length) {
                event.preventDefault();
                return;
            }

            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (event.shiftKey && document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            } else if (!event.shiftKey && document.activeElement === lastElement) {
                event.preventDefault();
                firstElement.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousBodyOverflow;
            rootElement.style.overflow = previousRootOverflow;
            document.body.style.overscrollBehavior = previousBodyOverscroll;
            rootElement.style.overscrollBehavior = previousRootOverscroll;
            document.removeEventListener("keydown", handleKeyDown);
            menuButtonRef.current?.focus();
        };
    }, [isMenuOpen]);

    const closeMenu = () => setIsMenuOpen(false);

    const toggleTheme = () => {
        const nextTheme = theme === "dark" ? "light" : "dark";
        try {
            window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
        } catch {
            // Keep the theme toggle usable when browser storage is unavailable.
        }

        setTheme(nextTheme);
    };

    return (
        <>
            <header className={styles.siteHeader}>
                <NavLink
                    className={styles.brand}
                    to={homeRoute.path}
                    end
                    aria-label="React Mini Projects home"
                >
                    <img
                        src={import.meta.env.BASE_URL + "logo.png"}
                        alt=""
                        width="56"
                        height="40"
                    />
                    <span className={styles.brandCopy}>
                        <span className={styles.brandText}>React Mini Projects</span>
                        <span className={styles.brandSubtext}>Small builds, practical ideas</span>
                    </span>
                </NavLink>

                <button
                    ref={menuButtonRef}
                    className={styles.menuButton}
                    type="button"
                    aria-label="Open navigation menu"
                    aria-expanded={isMenuOpen}
                    aria-controls="site-menu"
                    onClick={() => setIsMenuOpen(true)}
                >
                    <span>Menu</span>
                    <span className={styles.menuIcon} aria-hidden="true">
                        <FiMenu />
                    </span>
                </button>
            </header>

            <div
                className={`${styles.menuLayer} ${isMenuOpen ? styles.menuLayerOpen : ""}`}
                aria-hidden={!isMenuOpen}
            >
                <button
                    className={styles.backdrop}
                    type="button"
                    tabIndex={isMenuOpen ? 0 : -1}
                    aria-label="Close navigation menu"
                    onClick={closeMenu}
                />

                <aside
                    ref={drawerRef}
                    className={styles.drawer}
                    id="site-menu"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Navigation menu"
                >
                    <div className={styles.drawerTop}>
                        <div className={styles.drawerHeading}>
                            <label className={styles.searchField} htmlFor="menu-search">
                                <FiSearch aria-hidden="true" />
                                <input
                                    ref={searchInputRef}
                                    id="menu-search"
                                    type="search"
                                    placeholder="Search menu..."
                                    aria-label="Search menu"
                                    autoComplete="off"
                                    value={searchQuery}
                                    onChange={(event) => {
                                        const nextQuery = event.target.value;
                                        setSearchQuery(nextQuery);
                                        if (nextQuery.trim()) setAreProjectsExpanded(true);
                                    }}
                                />
                            </label>
                            <button
                                ref={closeButtonRef}
                                className={styles.closeButton}
                                type="button"
                                aria-label="Close menu"
                                onClick={closeMenu}
                            >
                                <FiX aria-hidden="true" />
                            </button>
                        </div>
                    </div>

                    <div className={styles.menuScrollArea}>
                        {(filteredMenuItems.length > 0 || showProjectsGroup) && (
                            <section className={styles.menuSection} aria-labelledby="pages-heading">
                                <h3 className={styles.sectionLabel} id="pages-heading">PAGES</h3>
                                <nav aria-label="Main navigation">
                                    <ul className={styles.navList} role="list">
                                        {filteredMenuItems.map(({ label, path, icon: Icon }) => (
                                            <li key={path}>
                                                <NavLink
                                                    className={styles.navLink}
                                                    to={path}
                                                    end
                                                    onClick={closeMenu}
                                                >
                                                    <span className={styles.navLinkLabel}>
                                                        <Icon aria-hidden="true" />
                                                        <span className={styles.navLinkCopy}>
                                                            <span>{label}</span>
                                                            <span className={styles.navLinkUrl}>{path}</span>
                                                        </span>
                                                    </span>
                                                    <FiArrowRight aria-hidden="true" />
                                                </NavLink>
                                            </li>
                                        ))}
                                        {showProjectsGroup && (
                                            <li className={styles.projectMenuItem}>
                                                <div className={styles.projectMenuHeader}>
                                                    <NavLink
                                                        className={styles.navLink}
                                                        to={projectsRoute.path}
                                                        end
                                                        onClick={closeMenu}
                                                    >
                                                        <span className={styles.navLinkLabel}>
                                                            <ProjectsIcon aria-hidden="true" />
                                                            <span className={styles.navLinkCopy}>
                                                                <span>{projectsRoute.label}</span>
                                                                <span className={styles.navLinkUrl}>{projectsRoute.path}</span>
                                                            </span>
                                                        </span>
                                                        <FiArrowRight aria-hidden="true" />
                                                    </NavLink>
                                                    <button
                                                        className={styles.projectToggle}
                                                        type="button"
                                                        aria-label={
                                                            projectsExpanded ? "Collapse projects" : "Expand projects"
                                                        }
                                                        aria-expanded={projectsExpanded}
                                                        aria-controls="project-subnav"
                                                        onClick={() => setAreProjectsExpanded((expanded) => !expanded)}
                                                    >
                                                        <FiChevronDown
                                                            className={projectsExpanded ? styles.projectToggleExpanded : ""}
                                                            aria-hidden="true"
                                                        />
                                                    </button>
                                                </div>
                                                {projectsExpanded && (
                                                    <ul className={styles.projectSubnav} id="project-subnav" role="list">
                                                        {filteredProjectItems.map(({ label, path, icon: Icon, projectNumber }) => (
                                                            <li key={path}>
                                                                <NavLink
                                                                    className={styles.navLink + " " + styles.projectChildLink}
                                                                    to={path}
                                                                    end
                                                                    onClick={closeMenu}
                                                                >
                                                                    <span className={styles.navLinkLabel}>
                                                                        <Icon aria-hidden="true" />
                                                                        <span className={styles.navLinkCopy}>
                                                                            <span className={styles.projectTitle}>
                                                                                <span className={styles.projectNumber}>{projectNumber}</span>
                                                                                <span>{label}</span>
                                                                            </span>
                                                                            <span className={styles.navLinkUrl}>{path}</span>
                                                                        </span>
                                                                    </span>
                                                                    <FiArrowRight aria-hidden="true" />
                                                                </NavLink>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                )}
                                            </li>
                                        )}
                                    </ul>
                                </nav>
                            </section>
                        )}

                        {filteredProfileLinks.length > 0 && (
                            <section className={styles.menuSection} aria-labelledby="profile-heading">
                                <h3 className={styles.sectionLabel} id="profile-heading">PROFILE</h3>
                                <ul className={styles.externalList} role="list">
                                    {filteredProfileLinks.map(({ label, href, icon: Icon }) => (
                                        <li key={href}>
                                            <a
                                                className={styles.externalLink}
                                                href={href}
                                                target={href.startsWith("mailto:") ? undefined : "_blank"}
                                                rel="noreferrer"
                                            >
                                                <span className={styles.externalLinkLabel}>
                                                    <Icon aria-hidden="true" />
                                                    <span className={styles.externalLinkCopy}>
                                                        <span>{label}</span>
                                                        <span className={styles.externalLinkUrl}>
                                                            {getLinkSubtext(href)}
                                                        </span>
                                                    </span>
                                                </span>
                                                <FiArrowUpRight aria-hidden="true" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {filteredSupportLinks.length > 0 && (
                            <section className={styles.menuSection} aria-labelledby="support-heading">
                                <h3 className={styles.sectionLabel} id="support-heading">SUPPORT</h3>
                                <ul className={styles.externalList} role="list">
                                    {filteredSupportLinks.map(({ label, href, icon: Icon }) => (
                                        <li key={href}>
                                            <a
                                                className={styles.externalLink}
                                                href={href}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                <span className={styles.externalLinkLabel}>
                                                    <Icon aria-hidden="true" />
                                                    <span className={styles.externalLinkCopy}>
                                                        <span>{label}</span>
                                                        <span className={styles.externalLinkUrl}>
                                                            {getLinkSubtext(href)}
                                                        </span>
                                                    </span>
                                                </span>
                                                <FiArrowUpRight aria-hidden="true" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {filteredMenuItems.length === 0 &&
                            filteredProfileLinks.length === 0 &&
                            filteredSupportLinks.length === 0 && (
                                <p className={styles.emptyState}>No matching links.</p>
                            )}
                    </div>

                    <div className={styles.drawerBottom}>
                        <div className={styles.themeRow}>
                            <div className={styles.themeCopy}>
                                <span className={styles.themeLabel}>Dark mode</span>
                                <span className={styles.themeDescription}>
                                    {theme === "dark" ? "On" : "Off"}
                                </span>
                            </div>
                            <button
                                className={`${styles.themeSwitch} ${theme === "dark" ? styles.themeSwitchOn : ""}`}
                                type="button"
                                role="switch"
                                aria-label="Dark mode"
                                aria-checked={theme === "dark"}
                                onClick={toggleTheme}
                            >
                                <span className={styles.themeSwitchKnob} />
                            </button>
                        </div>
                    </div>
                </aside>
            </div>
        </>
    );
};

export default Header;
