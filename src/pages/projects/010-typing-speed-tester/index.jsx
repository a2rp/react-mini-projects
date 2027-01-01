import { useEffect, useRef, useState } from "react";
import { FiActivity, FiArrowRight, FiRefreshCw, FiTarget, FiType } from "react-icons/fi";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";
import heroArtwork from "./images/typing-speed-hero.webp";

const TEST_SECONDS = 60;
const passages = [
    {
        id: "steady-progress",
        label: "Steady progress",
        text: "Small steps taken with care can lead to meaningful progress. Give one task your full attention, keep a comfortable pace, and let each finished sentence bring you closer to the goal.",
    },
    {
        id: "clear-thinking",
        label: "Clear thinking",
        text: "A quiet moment can make room for a clearer thought. Notice the details around you, choose what matters most, and move forward with patience instead of rushing to the finish.",
    },
    {
        id: "daily-practice",
        label: "Daily practice",
        text: "Good habits grow through regular practice. A few focused minutes each day can build confidence, improve your rhythm, and make a difficult skill feel more natural over time.",
    },
    {
        id: "curious-minds",
        label: "Curious minds",
        text: "Curiosity turns ordinary moments into chances to learn. Ask a thoughtful question, look for a useful answer, and share what you discover with someone who sees things differently.",
    },
];

const choosePassage = (currentId) => {
    const choices = passages.filter(({ id }) => id !== currentId);
    return choices[Math.floor(Math.random() * choices.length)] || passages[0];
};

const countCorrectCharacters = (typedText, passage) =>
    typedText.split("").reduce(
        (total, character, index) => total + Number(character === passage[index]),
        0,
    );

const TypingSpeedTester = () => {
    const [passage, setPassage] = useState(() => choosePassage());
    const [typedText, setTypedText] = useState("");
    const [startedAt, setStartedAt] = useState(null);
    const [secondsLeft, setSecondsLeft] = useState(TEST_SECONDS);
    const [isFinished, setIsFinished] = useState(false);
    const inputRef = useRef(null);

    useEffect(() => {
        if (startedAt === null || isFinished) return undefined;

        const intervalId = window.setInterval(() => {
            const elapsed = Math.floor((Date.now() - startedAt) / 1000);
            const nextSecondsLeft = Math.max(0, TEST_SECONDS - elapsed);
            setSecondsLeft((current) =>
                current === nextSecondsLeft ? current : nextSecondsLeft,
            );
            if (nextSecondsLeft === 0) setIsFinished(true);
        }, 200);

        return () => window.clearInterval(intervalId);
    }, [startedAt, isFinished]);

    const correctCharacters = countCorrectCharacters(typedText, passage.text);
    const errorCount = typedText.length - correctCharacters;
    const elapsedSeconds = startedAt === null
        ? 0
        : Math.max(1, Math.min(TEST_SECONDS, TEST_SECONDS - secondsLeft));
    const wordsPerMinute = elapsedSeconds
        ? Math.round((correctCharacters / 5) / (elapsedSeconds / 60))
        : 0;
    const accuracy = typedText.length
        ? Math.round((correctCharacters / typedText.length) * 100)
        : 100;
    const completion = Math.round((typedText.length / passage.text.length) * 100);

    const handleTyping = (event) => {
        if (isFinished) return;

        const nextText = event.target.value.slice(0, passage.text.length);
        if (startedAt === null && nextText.length > 0) setStartedAt(Date.now());
        setTypedText(nextText);
        if (nextText.length === passage.text.length) setIsFinished(true);
    };

    const startNewTest = () => {
        setPassage((currentPassage) => choosePassage(currentPassage.id));
        setTypedText("");
        setStartedAt(null);
        setSecondsLeft(TEST_SECONDS);
        setIsFinished(false);
        window.setTimeout(() => inputRef.current?.focus(), 0);
    };

    const statusMessage = isFinished
        ? typedText.length === passage.text.length
            ? "Passage complete. Nice work!"
            : "Time is up. Review your score and try another passage."
        : startedAt === null
            ? "Your timer begins with your first character."
            : "Keep going. Your score updates as you type.";

    return (
        <div className={styles.page}>
            <main className={styles.container}>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiType aria-hidden="true" /> MINI PROJECT 10 <span className={styles.heroDot} /> FIND YOUR RHYTHM</p>
                        <h1 className={styles.title}>A minute to build <span>momentum.</span></h1>
                        <p className={styles.intro}>Type a short passage and follow your speed as it changes. Track words per minute, accuracy, and the seconds left in your round.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#test-title"><span>Try a typing round</span><FiArrowRight aria-hidden="true" /></a>
                        <div className={styles.heroProof} aria-label="Typing test features">
                            <span><FiActivity aria-hidden="true" /> Live WPM</span>
                            <span><FiTarget aria-hidden="true" /> Accuracy score</span>
                            <span><FiRefreshCw aria-hidden="true" /> New passages</span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.heroVisualTop}><span><FiType aria-hidden="true" /> TYPING LAB</span><span><i /> 60 SECOND TEST</span></div>
                        <img className={styles.heroImage} src={heroArtwork} alt="Pastel keyboard keys with a glowing key and rising speed bars" />
                        <div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiActivity aria-hidden="true" /></span><span><strong>Stay with the words</strong><small>Your pace appears as you type</small></span></div>
                    </div>
                </header>

                <ReactConcepts
                    summary="React state tracks the passage, typed characters, and the one-minute timer. Derived values calculate WPM and accuracy, while conditional styles show correct, incorrect, and current characters."
                    concepts={["Controlled textarea", "Derived metrics", "Timer effect and feedback"]}
                />

                <section className={styles.testCard} aria-labelledby="test-title">
                    <header className={styles.cardHeader}>
                        <div className={styles.headingGroup}>
                            <span className={styles.cardIcon} aria-hidden="true">
                                <FiType />
                            </span>
                            <div>
                                <p className={styles.cardEyebrow}>ONE MINUTE TEST</p>
                                <h2 className={styles.cardTitle} id="test-title">
                                    Find your typing rhythm
                                </h2>
                            </div>
                        </div>
                        <button className={styles.newTestButton} type="button" onClick={startNewTest}>
                            <FiRefreshCw aria-hidden="true" />
                            <span>New passage</span>
                        </button>
                    </header>

                    <div className={styles.stats} aria-label="Typing test results" aria-live="polite">
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>Words per minute</span>
                            <strong className={styles.statValue}>{wordsPerMinute}</strong>
                            <span className={styles.statHint}>Net WPM</span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>Accuracy</span>
                            <strong className={styles.statValue}>
                                {accuracy}<span className={styles.statUnit}>%</span>
                            </strong>
                            <span className={styles.statHint}>Correct characters</span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>Time left</span>
                            <strong className={styles.statValue}>
                                {secondsLeft}<span className={styles.statUnit}>s</span>
                            </strong>
                            <span className={styles.statHint}>
                                {startedAt === null ? "Ready when you are" : "60-second round"}
                            </span>
                        </div>
                        <div className={styles.statCard}>
                            <span className={styles.statLabel}>Errors</span>
                            <strong className={styles.statValue}>{errorCount}</strong>
                            <span className={styles.statHint}>Characters to correct</span>
                        </div>
                    </div>

                    <div className={styles.progressRow}>
                        <div
                            className={styles.progressTrack}
                            role="progressbar"
                            aria-label="Passage progress"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            aria-valuenow={completion}
                        >
                            <span
                                className={styles.progressFill}
                                style={{ width: completion + "%" }}
                            />
                        </div>
                        <span className={styles.progressLabel}>{completion}%</span>
                    </div>

                    <div className={styles.passageSection}>
                        <div className={styles.passageHeading}>
                            <div>
                                <p className={styles.cardEyebrow}>TYPE THIS PASSAGE</p>
                                <h3 className={styles.passageTitle}>{passage.label}</h3>
                            </div>
                            <span className={styles.characterCount}>
                                {typedText.length} / {passage.text.length} characters
                            </span>
                        </div>

                        <p className={styles.passageText} aria-label="Passage to type">
                            {passage.text.split("").map((character, index) => {
                                const hasBeenTyped = index < typedText.length;
                                const isCurrent = index === typedText.length && !isFinished;
                                const isCorrect = hasBeenTyped && typedText[index] === character;
                                const characterClass = hasBeenTyped
                                    ? isCorrect
                                        ? styles.correctCharacter
                                        : styles.incorrectCharacter
                                    : isCurrent
                                        ? styles.currentCharacter
                                        : styles.pendingCharacter;

                                return (
                                    <span className={characterClass} key={index}>
                                        {character}
                                    </span>
                                );
                            })}
                        </p>

                        <label className={styles.inputLabel} htmlFor="typing-input">
                            Your typing
                        </label>
                        <textarea
                            ref={inputRef}
                            className={styles.typingInput}
                            id="typing-input"
                            value={typedText}
                            onChange={handleTyping}
                            onKeyDown={(event) => {
                                if (event.key === "Enter") event.preventDefault();
                            }}
                            placeholder="Click here and start typing..."
                            rows="4"
                            maxLength={passage.text.length}
                            disabled={isFinished}
                            autoCapitalize="off"
                            autoComplete="off"
                            spellCheck="false"
                            aria-describedby="typing-help"
                        />
                        <div className={styles.inputFooter}>
                            <p
                                className={styles.statusMessage}
                                id="typing-help"
                                role="status"
                                aria-live="polite"
                            >
                                {statusMessage}
                            </p>
                            <span className={styles.keyboardHint}>
                                <FiActivity aria-hidden="true" />
                                First keystroke starts the timer
                            </span>
                        </div>
                    </div>

                    {isFinished && (
                        <div className={styles.resultBanner} role="status">
                            <span className={styles.resultIcon} aria-hidden="true">
                                <FiTarget />
                            </span>
                            <div>
                                <strong>
                                    {typedText.length === passage.text.length
                                        ? "You finished the passage"
                                        : "Round complete"}
                                </strong>
                                <p>
                                    {wordsPerMinute} WPM at {accuracy}% accuracy. Start another
                                    passage to keep practicing.
                                </p>
                            </div>
                            <button type="button" onClick={startNewTest}>
                                Try again
                            </button>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};

export default TypingSpeedTester;