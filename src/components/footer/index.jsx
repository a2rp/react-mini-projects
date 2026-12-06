import { NavLink } from "react-router-dom";
import styles from "./styles.module.css";

const legalLinks = [
    { label: "Privacy Policy", path: "/legal/privacy-policy" },
    { label: "Terms of Use", path: "/legal/terms-of-use" },
    { label: "Disclaimer", path: "/legal/disclaimer" },
];

const Footer = () => (
    <footer className={styles.footer}>
        <span className={styles.copyright}>
            &copy; {new Date().getFullYear()}{" "}
            <a
                className={styles.copyrightLink}
                href="https://www.ashishranjan.net/"
                target="_blank"
                rel="noreferrer"
            >
                Ashish Ranjan
            </a>. All rights reserved.
        </span>
        <nav className={styles.legalLinks} aria-label="Legal pages">
            {legalLinks.map(({ label, path }) => (
                <NavLink className={styles.link} key={path} to={path}>
                    {label}
                </NavLink>
            ))}
        </nav>
    </footer>
);

export default Footer;
