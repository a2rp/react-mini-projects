import { useEffect, useMemo, useRef, useState } from "react";
import {
    FiArrowRight,
    FiAlignLeft,
    FiClock,
    FiCopy,
    FiFileText,
    FiHash,
    FiRotateCcw,
    FiType,
    FiTrash2,
    FiZap,
} from "react-icons/fi";
import heroArtwork from "./images/writing-stats-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const SAMPLE_TEXT = [
    "A useful idea becomes easier to understand when it is written clearly. Start with one thought, give it room to grow, and choose words that help the reader follow along.",
    "Short paragraphs make a page feel open. A few careful edits can turn a rough first draft into a message that is easier to read and remember.",
].join("\n\n");

const WORD_PATTERN = /[\p{L}\p{N}]+(?:['\u2019][\p{L}\p{N}]+)*/gu;
const LETTER_PATTERN = /\p{L}/gu;
const NUMBER_PATTERN = /\p{N}/gu;
const SENTENCE_PATTERN = /[.!?]+(?:["')\]]+)?(?=\s|$)/gu;

const analyzeText = (text) => {
    const trimmedText = text.trim();
    const words = text.match(WORD_PATTERN) || [];
    const characters = [...text];

    return {
        words: words.length,
        letters: (text.match(LETTER_PATTERN) || []).length,
        characters: characters.length,
        charactersWithoutWhitespace: characters.filter((character) => !/\s/u.test(character)).length,
        sentences: trimmedText
            ? (trimmedText.match(SENTENCE_PATTERN) || []).length || 1
            : 0,
        paragraphs: trimmedText
            ? trimmedText.split(/\n\s*\n/u).filter((paragraph) => paragraph.trim()).length
            : 0,
        numbers: (text.match(NUMBER_PATTERN) || []).length,
        whitespace: (text.match(/\s/gu) || []).length,
        longestWord: words.reduce((longest, word) => (
            [...word].length > [...longest].length ? word : longest
        ), ""),
    };
};

const WordAndLetterCounter = () => {
    const [text, setText] = useState("");
    const [wordGoal, setWordGoal] = useState("250");
    const [feedback, setFeedback] = useState("");
    const [isClearDialogOpen, setIsClearDialogOpen] = useState(false);
    const dialogRef = useRef(null);
    const cancelClearRef = useRef(null);

    const editorRef = useRef(null);

    const counts = useMemo(() => analyzeText(text), [text]);
    const goal = Number(wordGoal);
    const goalProgress = Math.min(100, Math.round((counts.words / goal) * 100));
    const readingMinutes = counts.words ? Math.ceil(counts.words / 200) : 0;

    useEffect(() => {
        if (!isClearDialogOpen) return undefined;

        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        cancelClearRef.current?.focus();

        const handleDialogKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsClearDialogOpen(false);
                return;
            }
            if (event.key !== "Tab") return;

            const buttons = dialogRef.current?.querySelectorAll("button:not(:disabled)");
            if (!buttons?.length) return;

            const firstButton = buttons[0];
            const lastButton = buttons[buttons.length - 1];
            if (!dialogRef.current?.contains(document.activeElement)) {
                event.preventDefault();
                firstButton.focus();
            } else if (event.shiftKey && document.activeElement === firstButton) {
                event.preventDefault();
                lastButton.focus();
            } else if (!event.shiftKey && document.activeElement === lastButton) {
                event.preventDefault();
                firstButton.focus();
            }
        };

        window.addEventListener("keydown", handleDialogKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleDialogKeyDown);
            if (previousFocus instanceof HTMLElement && previousFocus.isConnected) {
                if (previousFocus instanceof HTMLButtonElement && previousFocus.disabled) {
                    editorRef.current?.focus();
                } else {
                    previousFocus.focus();
                }
            }
        };
    }, [isClearDialogOpen]);

    const clearText = () => {
        setIsClearDialogOpen(true);
    };

    const confirmClearText = () => {
        setText("");
        setFeedback("Text cleared.");
        setIsClearDialogOpen(false);
    };
    const copyText = async () => {
        try {
            await navigator.clipboard.writeText(text);
            setFeedback("Text copied to the clipboard.");
        } catch {
            setFeedback("Clipboard access is unavailable. Select the text and copy it.");
        }
    };

    const metrics = [
        { label: "Letters", value: counts.letters, icon: FiType },
        { label: "Characters", value: counts.characters, icon: FiHash },
        { label: "Without whitespace", value: counts.charactersWithoutWhitespace, icon: FiFileText },
        { label: "Sentences", value: counts.sentences, icon: FiAlignLeft },
        { label: "Paragraphs", value: counts.paragraphs, icon: FiFileText },
        { label: "Digits", value: counts.numbers, icon: FiHash },
        { label: "Whitespace", value: counts.whitespace, icon: FiZap },
        { label: "Longest word", value: counts.longestWord || "-", icon: FiType },
    ];

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiType /> MINI PROJECT 22 <span className={styles.heroDot} /> WRITING STATS</p>
                        <h1 className={styles.title}>Know what your <span>words are doing.</span></h1>
                        <p className={styles.intro}>Paste or draft your text and get an instant count of words, characters, sentences, and reading time, all in one clear view.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#counter-workspace">Count your text <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiHash /> Live word count</span><span><FiClock /> Reading time</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>TEXT ANALYTICS</span><span><i /> LIVE COUNTING</span></div><img className={styles.heroImage} src={heroArtwork} alt="Ink strokes becoming tidy writing metrics and typographic forms" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiFileText /></span><span><strong>Every draft, in perspective</strong><small>Words, letters, and reading pace</small></span></div></div>
                </header>

                <ReactConcepts
                    summary="A controlled textarea keeps the source text in React state. Memoized derived counts update with each edit, and the word goal indicator reflects the current text without storing duplicate values."
                    concepts={["Controlled textarea", "Memoized derived data", "Unicode-aware counting", "Clipboard API"]}
                />

                <section className={styles.workspace} id="counter-workspace" aria-label="Text counter">
                    <article className={styles.editorCard} aria-labelledby="editor-title">
                        <header className={styles.cardHeader}>
                            <div className={styles.headingGroup}>
                                <span className={styles.iconBox} aria-hidden="true"><FiFileText /></span>
                                <div>
                                    <p className={styles.cardEyebrow}>LIVE TEXT EDITOR</p>
                                    <h2 className={styles.cardTitle} id="editor-title">Your text</h2>
                                </div>
                            </div>

                            <div className={styles.actions}>
                                <button
                                    className={styles.actionButton}
                                    type="button"
                                    onClick={() => {
                                        setText(SAMPLE_TEXT);
                                        setFeedback("Sample text loaded.");
                                    }}
                                >
                                    <FiZap aria-hidden="true" />
                                    <span>Sample</span>
                                </button>
                                <button
                                    className={styles.actionButton}
                                    type="button"
                                    onClick={copyText}
                                    disabled={!text}
                                >
                                    <FiCopy aria-hidden="true" />
                                    <span>Copy</span>
                                </button>
                                <button
                                    className={styles.actionButton}
                                    type="button"
                                    onClick={clearText}
                                    disabled={!text}
                                >
                                    <FiRotateCcw aria-hidden="true" />
                                    <span>Clear</span>
                                </button>
                            </div>
                        </header>

                        <div className={styles.editorBody}>
                            <label className={styles.inputLabel} htmlFor="counter-text">
                                Type or paste your text
                            </label>
                            <textarea
                                className={styles.textarea}
                                ref={editorRef}
                                id="counter-text"
                                value={text}
                                onChange={(event) => {
                                    setText(event.target.value);
                                    setFeedback("");
                                }}
                                placeholder="Start writing here, or paste text to count..."
                                rows={15}
                                spellCheck="true"
                                aria-describedby="editor-hint editor-count"
                            />
                            <div className={styles.editorFooter}>
                                <p className={styles.editorHint} id="editor-hint">
                                    Counts update instantly as you type.
                                </p>
                                <span className={styles.characterTotal} id="editor-count">
                                    {counts.characters.toLocaleString()} characters
                                </span>
                            </div>
                            <p className={styles.feedback} role="status" aria-live="polite">
                                {feedback}
                            </p>
                        </div>
                    </article>

                    <aside className={styles.analysisCard} aria-labelledby="analysis-title">
                        <header className={styles.cardHeader}>
                            <div className={styles.headingGroup}>
                                <span className={styles.iconBox} aria-hidden="true"><FiAlignLeft /></span>
                                <div>
                                    <p className={styles.cardEyebrow}>TEXT BREAKDOWN</p>
                                    <h2 className={styles.cardTitle} id="analysis-title">Live analysis</h2>
                                </div>
                            </div>
                            <span className={styles.liveBadge}><i aria-hidden="true" />LIVE</span>
                        </header>

                        <div className={styles.analysisBody}>
                            <div className={styles.wordSummary}>
                                <span className={styles.summaryLabel}>WORD COUNT</span>
                                <strong className={styles.wordValue}>{counts.words.toLocaleString()}</strong>
                                <span className={styles.wordCaption}>
                                    {counts.words === 1 ? "word in your text" : "words in your text"}
                                </span>
                            </div>

                            <div className={styles.readingTime}>
                                <span className={styles.readingIcon} aria-hidden="true"><FiClock /></span>
                                <div>
                                    <span className={styles.readingLabel}>Estimated reading time</span>
                                    <strong>{readingMinutes} {readingMinutes === 1 ? "minute" : "minutes"}</strong>
                                </div>
                            </div>

                            <div className={styles.goalBlock}>
                                <div className={styles.goalHeader}>
                                    <label htmlFor="word-goal">Word goal</label>
                                    <select
                                        id="word-goal"
                                        value={wordGoal}
                                        onChange={(event) => setWordGoal(event.target.value)}
                                    >
                                        <option value="100">100 words</option>
                                        <option value="250">250 words</option>
                                        <option value="500">500 words</option>
                                        <option value="1000">1,000 words</option>
                                    </select>
                                </div>
                                <div
                                    className={styles.progressTrack}
                                    role="progressbar"
                                    aria-label="Word goal progress"
                                    aria-valuemin="0"
                                    aria-valuemax={goal}
                                    aria-valuenow={Math.min(counts.words, goal)}
                                >
                                    <span style={{ width: goalProgress + "%" }} />
                                </div>
                                <p className={styles.goalCaption}>
                                    {counts.words.toLocaleString()} of {goal.toLocaleString()} words
                                    {counts.words >= goal && counts.words > 0 ? " - goal reached" : ""}
                                </p>
                            </div>

                            <div className={styles.metricGrid} aria-label="Text statistics">
                                {metrics.map(({ label, value, icon: Icon }) => (
                                    <div className={styles.metric} key={label}>
                                        <span className={styles.metricIcon} aria-hidden="true"><Icon /></span>
                                        <span className={styles.metricLabel}>{label}</span>
                                        <strong className={styles.metricValue}>
                                            {typeof value === "number" ? value.toLocaleString() : value}
                                        </strong>
                                    </div>
                                ))}
                            </div>

                            <p className={styles.note}>
                                Letters include characters from any language. Spaces, line breaks,
                                and tabs count as whitespace.
                            </p>
                        </div>
                    </aside>
                </section>
            </main>
            {isClearDialogOpen && (
                <div
                    className={styles.modalOverlay}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) setIsClearDialogOpen(false);
                    }}
                >
                    <section
                        className={styles.confirmDialog}
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="clear-dialog-title"
                        aria-describedby="clear-dialog-description"
                    >
                        <span className={styles.confirmIcon} aria-hidden="true"><FiTrash2 /></span>
                        <p className={styles.modalEyebrow}>CLEAR EDITOR</p>
                        <h2 className={styles.confirmTitle} id="clear-dialog-title">Clear all text?</h2>
                        <p className={styles.confirmDescription} id="clear-dialog-description">
                            This will remove the current text and reset all of its counts. This action cannot be undone.
                        </p>
                        <div className={styles.modalActions}>
                            <button
                                className={styles.keepButton}
                                type="button"
                                ref={cancelClearRef}
                                onClick={() => setIsClearDialogOpen(false)}
                            >
                                Keep editing
                            </button>
                            <button
                                className={styles.confirmClearButton}
                                type="button"
                                onClick={confirmClearText}
                            >
                                <FiTrash2 aria-hidden="true" />
                                <span>Clear text</span>
                            </button>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
};

export default WordAndLetterCounter;
