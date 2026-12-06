import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import styles from "./styles.module.css";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuButtonRef = useRef(null);
    const closeButtonRef = useRef(null);
    const drawerRef = useRef(null);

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
        closeButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsMenuOpen(false);
                return;
            }

            if (event.key !== "Tab") return;

            const focusableElements = drawerRef.current?.querySelectorAll(
                'a[href], button:not([disabled])',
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

    return (
        <>
            <header className={styles.siteHeader}>
                <Link
                    className={styles.brand}
                    to="/"
                    aria-label="React Mini Projects home"
                >
                    <img src="/logo.png" alt="" width="65" height="46" />
                </Link>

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
                    <nav className={styles.navigation} aria-label="Main navigation">
                        <Link className={styles.navLink} to="/" onClick={closeMenu}>
                            <span>Home</span>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M5 12h14m-6-6 6 6-6 6" />
                            </svg>
                        </Link>
                    </nav>

                    <div className={styles.drawerFooter}>
                        <img src="/logo.png" alt="" width="65" height="46" />
                        <p>Small React projects, built one at a time.</p>
                    </div>
                </aside>
            </div>
        </>
    );
};

export default Header;