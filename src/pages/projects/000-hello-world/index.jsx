import { useState } from "react";
import {
    FiArrowRight,
    FiArrowUpRight,
    FiCode,
    FiMessageCircle,
    FiRefreshCw,
    FiSmile,
    FiZap,
} from "react-icons/fi";
import ReactConcepts from "../../../components/reactConcepts";
import heroArtwork from "./images/hello-world-hero.webp";
import styles from "./styles.module.css";

const greetings = ["Hello", "Hi", "Welcome", "Good morning"];

const GreetingPreview = ({ greeting, name }) => (
    <section className={styles.previewCard} aria-labelledby="preview-title">
        <div className={styles.previewBar} aria-hidden="true">
            <span />
            <span />
            <span />
            <p>Live preview</p>
        </div>
        <div className={styles.previewContent}>
            <span className={styles.previewIcon} aria-hidden="true">
                <FiSmile />
            </span>
            <p className={styles.cardEyebrow}>YOUR FIRST REACT APP</p>
            <h2 className={styles.greeting} id="preview-title">
                {greeting}, {name || "world"}!
            </h2>
            <p className={styles.previewCopy}>
                {name
                    ? "Your greeting updates as you change the controls."
                    : "A classic first step, rendered by React."}
            </p>
        </div>
    </section>
);

const HelloWorld = () => {
    const [name, setName] = useState("");
    const [greeting, setGreeting] = useState(greetings[0]);

    const resetDemo = () => {
        setName("");
        setGreeting(greetings[0]);
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <header className={styles.hero} aria-labelledby="hello-world-title">
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}>
                            <span className={styles.eyebrowIcon} aria-hidden="true">
                                <FiCode />
                            </span>
                            MINI PROJECT 000
                            <span className={styles.eyebrowDivider}>/</span>
                            FIRST STEPS
                        </p>
                        <h1 className={styles.title} id="hello-world-title">
                            Hello, <span>world.</span>
                        </h1>
                        <p className={styles.intro}>
                            Meet React with a tiny interactive greeting. Choose a hello,
                            enter a name, and watch a reusable component respond to state
                            changes in real time.
                        </p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#interactive-demo">
                            <FiCode aria-hidden="true" />
                            <span>Try the greeting</span>
                            <FiArrowUpRight aria-hidden="true" />
                        </a>
                        <ul className={styles.heroHighlights} aria-label="What you will explore">
                            <li>
                                <FiCode aria-hidden="true" />
                                <span>JSX and components</span>
                            </li>
                            <li>
                                <FiMessageCircle aria-hidden="true" />
                                <span>Props in action</span>
                            </li>
                            <li>
                                <FiZap aria-hidden="true" />
                                <span>State updates live</span>
                            </li>
                        </ul>
                    </div>

                    <div className={styles.heroVisual}>
                        <span className={styles.artGlow} aria-hidden="true" />
                        <img
                            className={styles.heroArtwork}
                            src={heroArtwork}
                            alt="A playful 3D speech bubble beside a code panel, with colorful accents."
                            fetchPriority="high"
                        />
                        <div className={styles.artCaption}>
                            <span className={styles.artCaptionIcon} aria-hidden="true">
                                <FiMessageCircle />
                            </span>
                            <span className={styles.artCaptionText}>
                                <strong>Your first interactive component</strong>
                                <span>One small idea, brought to life</span>
                            </span>
                            <FiArrowRight className={styles.artCaptionArrow} aria-hidden="true" />
                        </div>
                    </div>
                </header>

                <ReactConcepts
                    summary="A small greeting introduces JSX, reusable components, props, and controlled inputs. React state updates the preview whenever you change a field."
                    concepts={["JSX and components", "Props", "State and controlled inputs"]}
                />

                <section
                    className={styles.demo}
                    id="interactive-demo"
                    aria-labelledby="demo-title"
                >
                    <div className={styles.demoHeader}>
                        <span className={styles.demoIcon} aria-hidden="true">
                            <FiCode />
                        </span>
                        <div>
                            <p className={styles.cardEyebrow}>INTERACTIVE DEMO</p>
                            <h2 className={styles.cardTitle} id="demo-title">
                                Make your first greeting
                            </h2>
                        </div>
                        <button className={styles.resetButton} type="button" onClick={resetDemo}>
                            <FiRefreshCw aria-hidden="true" />
                            <span>Reset</span>
                        </button>
                    </div>

                    <div className={styles.workspace}>
                        <form className={styles.controls} onSubmit={(event) => event.preventDefault()}>
                            <label className={styles.field}>
                                <span>Greeting</span>
                                <select
                                    value={greeting}
                                    onChange={(event) => setGreeting(event.target.value)}
                                >
                                    {greetings.map((option) => (
                                        <option key={option} value={option}>
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            </label>

                            <label className={styles.field}>
                                <span>Name</span>
                                <input
                                    type="text"
                                    autoComplete="off"
                                    maxLength={32}
                                    placeholder="Leave empty to say world"
                                    value={name}
                                    onChange={(event) => setName(event.target.value)}
                                />
                            </label>

                            <p className={styles.controlHint}>
                                Change either field and watch the preview respond.
                            </p>
                        </form>

                        <GreetingPreview greeting={greeting} name={name.trim()} />
                    </div>
                </section>
            </div>
        </div>
    );
};

export default HelloWorld;
