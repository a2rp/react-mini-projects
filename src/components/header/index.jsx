import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const menuItems = [{ label: "Home", path: "/" }];

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [theme, setTheme] = useState("light");
    const menuButtonRef = useRef(null);
    const closeButtonRef = useRef(null);
    const searchInputRef = useRef(null);
    const drawerRef = useRef(null);

    const filteredMenuItems = menuItems.filter(({ label }) =>
        label.toLowerCase().includes(searchQuery.trim().toLowerCase()),
    );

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
        document.documentElement.dataset.theme = nextTheme;
        setTheme(nextTheme);
    };

    return (
        <>
            <header className={styles.siteHeader}>
                <NavLink
                    className={styles.brand}
                    to="/"
                    end
                    aria-label="React Mini Projects home"
                >
                    <img src="/logo.png" alt="" width="65" height="46" />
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
                        <span />
                        <span />
                        <span />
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
                            <span className={styles.eyebrow}>MENU</span>
                            <button
                                ref={closeButtonRef}
                                className={styles.closeButton}
                                type="button"
                                aria-label="Close menu"
                                onClick={closeMenu}
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="m6 6 12 12M18 6 6 18" />
                                </svg>
                            </button>
                        </div>

                        <h2 className={styles.drawerTitle}>Explore</h2>
                        <label className={styles.searchField} htmlFor="menu-search">
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <circle cx="10.8" cy="10.8" r="6.8" />
                                <path d="m16 16 4.2 4.2" />
                            </svg>
                            <input
                                ref={searchInputRef}
                                id="menu-search"
                                type="search"
                                placeholder="Search pages..."
                                autoComplete="off"
                                value={searchQuery}
                                onChange={(event) => setSearchQuery(event.target.value)}
                            />
                        </label>
                    </div>

                    <div className={styles.menuScrollArea}>
                        <p className={styles.sectionLabel}>PAGES</p>
                        {filteredMenuItems.length > 0 ? (
                            <nav aria-label="Main navigation">
                                <ul className={styles.navList} role="list">
                                    {filteredMenuItems.map(({ label, path }) => (
                                        <li key={path}>
                                            <NavLink
                                                className={styles.navLink}
                                                to={path}
                                                end
                                                onClick={closeMenu}
                                            >
                                                <span>{label}</span>
                                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                                    <path d="M5 12h14m-6-6 6 6-6 6" />
                                                </svg>
                                            </NavLink>
                                        </li>
                                    ))}
                                </ul>
                            </nav>
                        ) : (
                            <p className={styles.emptyState}>No matching pages.</p>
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