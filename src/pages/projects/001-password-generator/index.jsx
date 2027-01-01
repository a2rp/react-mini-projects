import { useState } from "react";
import { FiArrowDown, FiCheck, FiCopy, FiKey, FiLock, FiRefreshCw, FiShield, FiZap } from "react-icons/fi";
import styles from "./styles.module.css";
import heroImage from "./images/password-security-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";

const characterGroups = [
    { key: "lowercase", label: "Lowercase letters", example: "a-z", characters: "abcdefghijklmnopqrstuvwxyz" },
    { key: "uppercase", label: "Uppercase letters", example: "A-Z", characters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
    { key: "numbers", label: "Numbers", example: "0-9", characters: "0123456789" },
    { key: "symbols", label: "Symbols", example: "!@#$", characters: "!@#$%^&*()-_=+[]{}:,.?" },
];

const initialOptions = {
    lowercase: true,
    uppercase: true,
    numbers: true,
    symbols: true,
};

const secureRandomIndex = (max) => {
    const cryptoApi = globalThis.crypto;
    if (!cryptoApi?.getRandomValues) {
        throw new Error("Secure random generation is not available in this browser.");
    }

    const bytes = new Uint8Array(1);
    const limit = Math.floor(256 / max) * max;
    do {
        cryptoApi.getRandomValues(bytes);
    } while (bytes[0] >= limit);

    return bytes[0] % max;
};

const generatePassword = (length, options) => {
    const activeGroups = characterGroups.filter(({ key }) => options[key]);
    if (activeGroups.length === 0) {
        throw new Error("Choose at least one character type.");
    }

    const pool = activeGroups.map(({ characters }) => characters).join("");
    const passwordCharacters = activeGroups.map(({ characters }) =>
        characters[secureRandomIndex(characters.length)],
    );

    while (passwordCharacters.length < length) {
        passwordCharacters.push(pool[secureRandomIndex(pool.length)]);
    }

    for (let index = passwordCharacters.length - 1; index > 0; index -= 1) {
        const swapIndex = secureRandomIndex(index + 1);
        [passwordCharacters[index], passwordCharacters[swapIndex]] = [
            passwordCharacters[swapIndex],
            passwordCharacters[index],
        ];
    }

    return passwordCharacters.join("");
};

const getStrength = (value) => {
    if (!value) {
        return {
            level: 0,
            label: "Not checked",
            hint: "Enter a password to see a basic strength estimate.",
        };
    }

    const groupCount = [/[a-z]/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((pattern) =>
        pattern.test(value),
    ).length;
    const points =
        Number(value.length >= 8) +
        Number(value.length >= 12) +
        Number(value.length >= 16) +
        Math.max(0, groupCount - 1);

    if (value.length < 8 || points <= 1) {
        return {
            level: 1,
            label: "Weak",
            hint: "Try a longer password and add another character type.",
        };
    }

    if (points <= 2) {
        return {
            level: 2,
            label: "Fair",
            hint: "Add more length or another character type to improve it.",
        };
    }

    if (points <= 4) {
        return {
            level: 3,
            label: "Good",
            hint: "Good length and variety. Avoid reusing this password.",
        };
    }

    return {
        level: 4,
        label: "Strong",
        hint: "Strong estimate. Use a unique password for each account.",
    };
};

const PasswordGenerator = () => {
    const [length, setLength] = useState(16);
    const [options, setOptions] = useState(initialOptions);
    const [password, setPassword] = useState("");
    const [feedback, setFeedback] = useState("");
    const [feedbackType, setFeedbackType] = useState("status");
    const strength = getStrength(password);

    const handleGenerate = () => {
        try {
            setPassword(generatePassword(length, options));
            setFeedback("");
            setFeedbackType("status");
        } catch (error) {
            setFeedback(error.message);
            setFeedbackType("alert");
        }
    };

    const handlePasswordChange = (event) => {
        setPassword(event.target.value);
        setFeedback("");
        setFeedbackType("status");
    };

    const handleCopy = async () => {
        if (!password) return;

        try {
            if (!navigator.clipboard?.writeText) {
                throw new Error("Clipboard access is not available.");
            }
            await navigator.clipboard.writeText(password);
            setFeedback("Password copied to clipboard.");
            setFeedbackType("status");
        } catch {
            setFeedback("Copy is unavailable. Select the password and copy it manually.");
            setFeedbackType("alert");
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiShield aria-hidden="true" /> MINI PROJECT 01 <span className={styles.eyebrowDot} /> PRIVATE BY DESIGN</p>
                        <h1 className={styles.title}>Make every login <span>harder to guess.</span></h1>
                        <p className={styles.intro}>Build a strong, one of a kind password in seconds. Tune the length, choose your character mix, then check its strength as you type.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#generator-title"><span>Create a password</span><FiArrowDown aria-hidden="true" /></a>
                        <div className={styles.heroProof} aria-label="Password tool features">
                            <span><FiKey aria-hidden="true" /> Custom length</span>
                            <span><FiZap aria-hidden="true" /> Instant strength check</span>
                            <span><FiLock aria-hidden="true" /> Generated in browser</span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.visualTopline}><span><FiLock aria-hidden="true" /> SECURE WORKSPACE</span><span className={styles.onlineStatus}><i /> READY</span></div>
                        <img className={styles.heroImage} src={heroImage} alt="Glossy blue security shield with a glowing keyhole, key and abstract password tiles" />
                        <div className={styles.visualCard}>
                            <span className={styles.visualCardIcon}><FiCheck aria-hidden="true" /></span>
                            <span><strong>Built for stronger habits</strong><small>One unique password at a time</small></span>
                            <FiShield className={styles.visualCardShield} aria-hidden="true" />
                        </div>
                    </div>
                </header>
                <ReactConcepts
                    summary="React state keeps the password options and length in sync with the controls. Event handlers generate a new password, while derived strength feedback changes with the current value."
                    concepts={["Controlled inputs", "Event handlers", "Derived strength feedback"]}
                />

                <div className={styles.workspace}>
                    <section className={styles.generatorCard} aria-labelledby="generator-title">
                        <div className={styles.cardHeading}>
                            <span className={styles.cardIcon} aria-hidden="true">
                                <FiRefreshCw />
                            </span>
                            <div>
                                <p className={styles.cardEyebrow}>CREATE A PASSWORD</p>
                                <h2 className={styles.cardTitle} id="generator-title">
                                    Generator
                                </h2>
                            </div>
                        </div>

                        <div className={styles.passwordField}>
                            <label className={styles.fieldLabel} htmlFor="password-value">
                                Password to check or generate
                            </label>
                            <div className={styles.passwordControl}>
                                <input
                                    className={styles.passwordInput}
                                    id="password-value"
                                    type="text"
                                    autoComplete="new-password"
                                    autoCapitalize="off"
                                    spellCheck="false"
                                    value={password}
                                    onChange={handlePasswordChange}
                                    placeholder="Your password will appear here"
                                />
                                <button
                                    className={styles.copyButton}
                                    type="button"
                                    onClick={handleCopy}
                                    disabled={!password}
                                    aria-label="Copy password"
                                >
                                    <FiCopy aria-hidden="true" />
                                    <span>Copy</span>
                                </button>
                            </div>
                        </div>

                        <div className={styles.lengthControl}>
                            <div className={styles.lengthHeading}>
                                <label className={styles.fieldLabel} htmlFor="password-length">
                                    Password length
                                </label>
                                <output className={styles.lengthValue} htmlFor="password-length">
                                    {length}
                                </output>
                            </div>
                            <input
                                className={styles.rangeInput}
                                id="password-length"
                                type="range"
                                min="8"
                                max="64"
                                value={length}
                                onChange={(event) => setLength(Number(event.target.value))}
                            />
                            <div className={styles.rangeLabels} aria-hidden="true">
                                <span>8 characters</span>
                                <span>64 characters</span>
                            </div>
                        </div>

                        <fieldset className={styles.optionsFieldset}>
                            <legend className={styles.fieldLabel}>Include character types</legend>
                            <div className={styles.optionGrid}>
                                {characterGroups.map(({ key, label, example }) => (
                                    <label className={styles.option} key={key}>
                                        <input
                                            type="checkbox"
                                            checked={options[key]}
                                            onChange={(event) =>
                                                setOptions((currentOptions) => ({
                                                    ...currentOptions,
                                                    [key]: event.target.checked,
                                                }))
                                            }
                                        />
                                        <span className={styles.optionCopy}>
                                            <span>{label}</span>
                                            <span className={styles.optionExample}>{example}</span>
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </fieldset>

                        <button
                            className={styles.generateButton}
                            type="button"
                            onClick={handleGenerate}
                        >
                            <FiRefreshCw aria-hidden="true" />
                            <span>Generate password</span>
                        </button>

                        {feedback && (
                            <p className={styles.feedback} role={feedbackType}>
                                {feedback}
                            </p>
                        )}
                    </section>

                    <aside className={styles.strengthCard} aria-labelledby="strength-title">
                        <div className={styles.cardHeading}>
                            <span className={styles.cardIcon} aria-hidden="true">
                                <FiShield />
                            </span>
                            <div>
                                <p className={styles.cardEyebrow}>LIVE CHECK</p>
                                <h2 className={styles.cardTitle} id="strength-title">
                                    Password strength
                                </h2>
                            </div>
                        </div>

                        <div className={styles.strengthSummary}>
                            <span className={styles.strengthCaption}>Estimated strength</span>
                            <strong
                                className={styles.strengthValue}
                                data-level={strength.level}
                            >
                                {strength.label}
                            </strong>
                        </div>

                        <div
                            className={styles.meter}
                            role="meter"
                            aria-label={`Password strength: ${strength.label}`}
                            aria-valuemin="0"
                            aria-valuemax="4"
                            aria-valuenow={strength.level}
                        >
                            {[1, 2, 3, 4].map((level) => (
                                <span
                                    className={styles.meterSegment}
                                    data-active={strength.level >= level}
                                    data-level={strength.level}
                                    key={level}
                                />
                            ))}
                        </div>

                        <p className={styles.strengthHint}>{strength.hint}</p>

                        <div className={styles.strengthNote}>
                            <FiShield aria-hidden="true" />
                            <p>
                                This estimate checks length and character variety. It does not
                                detect common or reused passwords.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default PasswordGenerator;