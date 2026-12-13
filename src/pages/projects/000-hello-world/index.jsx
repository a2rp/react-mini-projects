import { useState } from "react";
import { FiCode, FiRefreshCw, FiSmile } from "react-icons/fi";
import ReactConcepts from "../../../components/reactConcepts";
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
                <header className={styles.hero}>
                    <p className={styles.eyebrow}>MINI PROJECT 00</p>
                    <h1 className={styles.title}>Hello World</h1>
                    <p className={styles.intro}>
                        Start with the classic first React app. Choose a greeting and enter a name
                        to see your component update instantly.
                    </p>
                </header>

                <ReactConcepts
                    summary="A small greeting introduces JSX, reusable components, props, and controlled inputs. React state updates the preview whenever you change a field."
                    concepts={["JSX and components", "Props", "State and controlled inputs"]}
                />

                <section className={styles.demo} aria-labelledby="demo-title">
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
                                Try changing either field and watch the preview respond.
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
