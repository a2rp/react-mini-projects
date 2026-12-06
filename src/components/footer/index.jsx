import { NavLink } from "react-router-dom";
import routeConfig from "../../data/routes.json";
import styles from "./styles.module.css";

const legalLinks = routeConfig.filter(({ kind }) => kind === "legal");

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
