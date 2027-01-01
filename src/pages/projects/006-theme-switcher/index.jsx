import { useEffect, useState } from "react";
import { FiBell, FiCheck, FiLayers, FiMoon, FiRefreshCw, FiSun, FiUser } from "react-icons/fi";
import styles from "./styles.module.css";
import heroArtwork from "./images/theme-switcher-hero.webp";
import heroArtwork from "./images/theme-switcher-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";

const STORAGE_KEY = "react-mini-projects-theme-switcher";
const accents = [
    { id: "violet", label: "Violet", color: "#8b5cf6", soft: "#eee8ff" },
    { id: "blue", label: "Blue", color: "#3478f6", soft: "#e5efff" },
    { id: "green", label: "Green", color: "#159a72", soft: "#e2f5ed" },
    { id: "orange", label: "Orange", color: "#e47735", soft: "#fff0e4" },
    { id: "rose", label: "Rose", color: "#df5278", soft: "#ffe8ef" },
];

const getSavedSettings = () => {
    try {
        const savedSettings = JSON.parse(localStorage.getItem(STORAGE_KEY));
        return {
            mode: savedSettings?.mode === "dark" ? "dark" : "light",
            accent: accents.some(({ id }) => id === savedSettings?.accent)
                ? savedSettings.accent
                : "violet",
        };
    } catch {
        return { mode: "light", accent: "violet" };
    }
};

const ThemeSwitcher = () => {
    const [settings, setSettings] = useState(getSavedSettings);
    const selectedAccent = accents.find(({ id }) => id === settings.accent) || accents[0];
    const isDark = settings.mode === "dark";
    const previewStyle = {
        "--preview-background": isDark ? "#11151e" : "#f4f6fb",
        "--preview-surface": isDark ? "#1b2230" : "#ffffff",
        "--preview-text": isDark ? "#f4f6fb" : "#202534",
        "--preview-muted": isDark ? "#a2adbf" : "#737d90",
        "--preview-border": isDark ? "#30394a" : "#e1e6ef",
        "--preview-accent": selectedAccent.color,
        "--preview-accent-soft": isDark ? selectedAccent.color + "30" : selectedAccent.soft,
    };

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
        } catch {
            // The preview still works when browser storage is unavailable.
        }
    }, [settings]);

    const updateSettings = (nextSettings) => {
        setSettings((currentSettings) => ({ ...currentSettings, ...nextSettings }));
    };

    const resetSettings = () => setSettings({ mode: "light", accent: "violet" });

    return (
        <div className={styles.page}>
            <main className={styles.container}>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiLayers aria-hidden="true" /> MINI PROJECT 06 <span className={styles.heroDot} /> YOUR DISPLAY, YOUR WAY</p>
                        <h1 className={styles.title}>Find your <span>favorite mode.</span></h1>
                        <p className={styles.intro}>Shape the interface around your day. Compare light and dark themes, pick an accent color, and see your saved preferences update the workspace preview.</p>
                        <a className={styles.heroAction} href="#controls-title"><span>Customize appearance</span><FiArrowRight aria-hidden="true" /></a>
                        <div className={styles.heroProof} aria-label="Theme features">
                            <span><FiSun aria-hidden="true" /> Light and dark</span>
                            <span><FiCheck aria-hidden="true" /> Five accents</span>
                            <span><FiRefreshCw aria-hidden="true" /> Saved locally</span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.heroVisualTop}><span><FiLayers aria-hidden="true" /> THEME STUDIO</span><span><i /> LIVE PREVIEW</span></div>
                        <img className={styles.heroImage} src={heroArtwork} alt="Light and dark interface panels with a central theme toggle and color swatches" />
                        <div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiCheck aria-hidden="true" /></span><span><strong>Make it yours</strong><small>Your choice stays on this device</small></span></div>
                    </div>
                </header>
                <ReactConcepts
                    summary="React state holds the selected mode and accent. An effect saves preferences in localStorage, and derived values update the preview colors."
                    concepts={["State and effects", "localStorage persistence", "Derived styles"]}
                />

                <div className={styles.workspace}>
                    <section className={styles.controlsCard} aria-labelledby="controls-title">
                        <div className={styles.sectionHeading}>
                            <span className={styles.cardIcon} aria-hidden="true"><FiLayers /></span>
                            <div>
                                <p className={styles.cardEyebrow}>PERSONALIZE</p>
                                <h2 className={styles.cardTitle} id="controls-title">Appearance</h2>
                            </div>
                        </div>

                        <fieldset className={styles.controlGroup}>
                            <legend className={styles.controlLabel}>Color mode</legend>
                            <div className={styles.modeOptions}>
                                <button
                                    className={styles.modeButton + (settings.mode === "light" ? " " + styles.modeButtonActive : "")}
                                    type="button"
                                    aria-pressed={settings.mode === "light"}
                                    onClick={() => updateSettings({ mode: "light" })}
                                >
                                    <FiSun aria-hidden="true" />
                                    <span>Light</span>
                                </button>
                                <button
                                    className={styles.modeButton + (settings.mode === "dark" ? " " + styles.modeButtonActive : "")}
                                    type="button"
                                    aria-pressed={settings.mode === "dark"}
                                    onClick={() => updateSettings({ mode: "dark" })}
                                >
                                    <FiMoon aria-hidden="true" />
                                    <span>Dark</span>
                                </button>
                            </div>
                        </fieldset>

                        <fieldset className={styles.controlGroup}>
                            <legend className={styles.controlLabel}>Accent color</legend>
                            <div className={styles.accentOptions}>
                                {accents.map(({ id, label, color }) => (
                                    <button
                                        className={styles.accentButton}
                                        key={id}
                                        type="button"
                                        aria-label={label + " accent"}
                                        aria-pressed={settings.accent === id}
                                        onClick={() => updateSettings({ accent: id })}
                                    >
                                        <span className={styles.accentSwatch} style={{ "--swatch-color": color }}>
                                            {settings.accent === id && <FiCheck aria-hidden="true" />}
                                        </span>
                                        <span>{label}</span>
                                    </button>
                                ))}
                            </div>
                        </fieldset>

                        <div className={styles.savedNote} role="status">
                            <FiCheck aria-hidden="true" />
                            <span>Your preference is saved automatically.</span>
                        </div>
                        <button className={styles.resetButton} type="button" onClick={resetSettings}>
                            <FiRefreshCw aria-hidden="true" />
                            <span>Reset appearance</span>
                        </button>
                    </section>

                    <section className={styles.previewSection} aria-labelledby="preview-title">
                        <div className={styles.previewHeading}>
                            <div>
                                <p className={styles.cardEyebrow}>LIVE PREVIEW</p>
                                <h2 className={styles.previewTitle} id="preview-title">Your workspace</h2>
                            </div>
                            <span className={styles.modeBadge}>{isDark ? "Dark" : "Light"} mode</span>
                        </div>

                        <div className={styles.preview} data-mode={settings.mode} style={previewStyle}>
                            <div className={styles.previewNav}>
                                <div className={styles.previewBrand}>
                                    <span className={styles.previewLogo}><FiLayers aria-hidden="true" /></span>
                                    <span>Studio space</span>
                                </div>
                                <button className={styles.notificationButton} type="button" aria-label="Notifications">
                                    <FiBell aria-hidden="true" />
                                </button>
                            </div>

                            <div className={styles.previewContent}>
                                <p className={styles.previewOverline}>MONDAY, OCTOBER 14</p>
                                <h3 className={styles.previewGreeting}>Good morning, Alex</h3>
                                <p className={styles.previewCaption}>Here is a quick look at your workspace.</p>

                                <article className={styles.profileCard}>
                                    <div className={styles.profileAvatar}><FiUser aria-hidden="true" /></div>
                                    <div className={styles.profileCopy}>
                                        <span className={styles.profileName}>Alex Morgan</span>
                                        <span className={styles.profileRole}>Product designer</span>
                                    </div>
                                    <span className={styles.onlineDot} aria-label="Online" />
                                </article>

                                <div className={styles.previewStats}>
                                    <article className={styles.statCard}>
                                        <span className={styles.statLabel}>Projects</span>
                                        <strong>12</strong>
                                        <span className={styles.statChange}>3 active this week</span>
                                    </article>
                                    <article className={styles.statCard}>
                                        <span className={styles.statLabel}>Tasks done</span>
                                        <strong>28</strong>
                                        <span className={styles.statChange}>On track</span>
                                    </article>
                                </div>

                                <button className={styles.previewAction} type="button">
                                    View workspace
                                </button>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default ThemeSwitcher;