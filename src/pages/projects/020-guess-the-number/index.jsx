import { useState } from "react";
import { FiArrowRight, FiActivity, FiArrowDown, FiArrowUp, FiCheck, FiHash, FiRefreshCw, FiTarget, FiZap } from "react-icons/fi";
import heroArtwork from "./images/number-quest-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const DIFFICULTIES = [
    { id: "easy", label: "Easy", range: 50, attempts: 10, note: "1 to 50" },
    { id: "classic", label: "Classic", range: 100, attempts: 7, note: "1 to 100" },
    { id: "expert", label: "Expert", range: 200, attempts: 8, note: "1 to 200" },
];

const createTarget = (range, previousTarget) => {
    const nextTarget = Math.floor(Math.random() * range) + 1;
    if (nextTarget !== previousTarget) return nextTarget;
    return nextTarget === range ? 1 : nextTarget + 1;
};

const GuessTheNumber = () => {
    const [difficultyId, setDifficultyId] = useState("classic");
    const [target, setTarget] = useState(() => createTarget(100));
    const [guess, setGuess] = useState("");
    const [attempts, setAttempts] = useState([]);
    const [phase, setPhase] = useState("playing");
    const [feedback, setFeedback] = useState({ kind: "ready", title: "A number is waiting", text: "Enter a guess to get your first clue." });
    const [stats, setStats] = useState({ games: 0, wins: 0, losses: 0, best: null });

    const difficulty = DIFFICULTIES.find((item) => item.id === difficultyId);
    const guessesLeft = Math.max(0, difficulty.attempts - attempts.length);
    const isComplete = phase !== "playing";

    const startNewGame = (nextDifficultyId = difficultyId) => {
        const nextDifficulty = DIFFICULTIES.find((item) => item.id === nextDifficultyId);
        setDifficultyId(nextDifficultyId);
        setTarget((currentTarget) => createTarget(nextDifficulty.range, currentTarget));
        setGuess("");
        setAttempts([]);
        setPhase("playing");
        setFeedback({ kind: "ready", title: "A number is waiting", text: `Pick an integer from 1 to ${nextDifficulty.range}.` });
    };

    const submitGuess = (event) => {
        event.preventDefault();
        if (isComplete) return;

        const value = Number(guess);
        if (!Number.isInteger(value) || value < 1 || value > difficulty.range) {
            setFeedback({ kind: "error", title: "Check your guess", text: `Enter a whole number from 1 to ${difficulty.range}.` });
            return;
        }
        if (attempts.some((attempt) => attempt.value === value)) {
            setFeedback({ kind: "error", title: "Already tried", text: `${value} is already in your guess history. Try a different number.` });
            return;
        }

        const nextAttempts = [{ value, clue: value === target ? "Correct" : value < target ? "Too low" : "Too high" }, ...attempts];
        setAttempts(nextAttempts);
        setGuess("");

        if (value === target) {
            setPhase("won");
            setFeedback({ kind: "win", title: "You found it!", text: `${target} was the number. You got it in ${nextAttempts.length} ${nextAttempts.length === 1 ? "guess" : "guesses"}.` });
            setStats((current) => ({
                ...current,
                games: current.games + 1,
                wins: current.wins + 1,
                best: current.best === null ? nextAttempts.length : Math.min(current.best, nextAttempts.length),
            }));
            return;
        }

        if (nextAttempts.length >= difficulty.attempts) {
            setPhase("lost");
            setFeedback({ kind: "loss", title: "Out of guesses", text: `The number was ${target}. Start another round and try a new range.` });
            setStats((current) => ({ ...current, games: current.games + 1, losses: current.losses + 1 }));
            return;
        }

        setFeedback(value < target
            ? { kind: "low", title: "Go higher", text: `${value} is too low. Try a larger number.` }
            : { kind: "high", title: "Go lower", text: `${value} is too high. Try a smaller number.` });
    };

    const FeedbackIcon = feedback.kind === "win" ? FiCheck
        : feedback.kind === "low" ? FiArrowUp
            : feedback.kind === "high" ? FiArrowDown
                : feedback.kind === "loss" ? FiTarget
                    : feedback.kind === "error" ? FiZap
                        : FiActivity;

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiHash /> MINI PROJECT 20 <span className={styles.heroDot} /> NUMBER QUEST</p>
                        <h1 className={styles.title}>Can you find the <span>hidden number?</span></h1>
                        <p className={styles.intro}>Choose your challenge, follow the higher and lower hints, and see how quickly you can crack the secret number.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#guess-game">Take the challenge <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiZap /> Three difficulty levels</span><span><FiHash /> Helpful clues</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>THE SECRET IS SET</span><span><i /> YOUR TURN</span></div><img className={styles.heroImage} src={heroArtwork} alt="A glowing mystery sphere with higher and lower hint symbols" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiCheck /></span><span><strong>Every guess brings a clue</strong><small>Use the hints to narrow it down</small></span></div></div>
                </header>

                <ReactConcepts
                    summary="A controlled input captures each guess, React state tracks the round and its history, and derived values update the remaining attempts. Conditional feedback responds to every guess and ends the game when the number is found or attempts run out."
                    concepts={["Controlled form input", "Stateful game rounds", "Derived attempt count", "Conditional feedback"]}
                />

                <section className={styles.workspace} id="guess-game" aria-labelledby="game-title">
                    <div className={styles.gameCard}>
                        <div className={styles.cardHeader}>
                            <div className={styles.cardHeading}>
                                <span className={styles.iconBox} aria-hidden="true"><FiTarget /></span>
                                <div><p className={styles.cardEyebrow}>THE NUMBER VAULT</p><h2 className={styles.cardTitle} id="game-title">Can you find it?</h2></div>
                            </div>
                            <button className={styles.resetButton} type="button" onClick={() => startNewGame()}>
                                <FiRefreshCw aria-hidden="true" /><span>New game</span>
                            </button>
                        </div>

                        <div className={styles.difficultyArea}>
                            <span className={styles.sectionLabel}>CHOOSE YOUR RANGE</span>
                            <div className={styles.difficultyOptions} role="group" aria-label="Choose difficulty">
                                {DIFFICULTIES.map((option) => (
                                    <button
                                        className={`${styles.difficultyButton} ${difficultyId === option.id ? styles.difficultySelected : ""}`}
                                        key={option.id}
                                        type="button"
                                        aria-pressed={difficultyId === option.id}
                                        onClick={() => startNewGame(option.id)}
                                    >
                                        <strong>{option.label}</strong><span>{option.note}</span><small>{option.attempts} guesses</small>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className={styles.playArea}>
                            <div className={styles.roundMeta}>
                                <span><FiHash aria-hidden="true" /> RANGE 1 - {difficulty.range}</span>
                                <span className={styles.attemptBadge}>{guessesLeft} {guessesLeft === 1 ? "GUESS" : "GUESSES"} LEFT</span>
                            </div>

                            <div className={styles.numberDisplay} data-phase={phase}>
                                <span className={styles.numberCaption}>{isComplete ? "THE NUMBER WAS" : "I'M THINKING OF"}</span>
                                <strong>{isComplete ? target : "? ? ?"}</strong>
                                <span className={styles.numberRange}>Pick a whole number from 1 to {difficulty.range}</span>
                            </div>

                            <form className={styles.guessForm} onSubmit={submitGuess}>
                                <label className={styles.guessLabel} htmlFor="number-guess">YOUR GUESS</label>
                                <div className={styles.inputRow}>
                                    <input
                                        id="number-guess"
                                        className={styles.guessInput}
                                        type="number"
                                        inputMode="numeric"
                                        min="1"
                                        max={difficulty.range}
                                        step="1"
                                        placeholder={`1 - ${difficulty.range}`}
                                        value={guess}
                                        onChange={(event) => setGuess(event.target.value)}
                                        disabled={isComplete}
                                        aria-describedby="guess-help"
                                    />
                                    <button className={styles.guessButton} type="submit" disabled={isComplete || !guess}>
                                        <span>Lock in guess</span><FiArrowUp aria-hidden="true" />
                                    </button>
                                </div>
                                <p className={styles.inputHelp} id="guess-help">Use a whole number. You cannot submit the same guess twice.</p>
                            </form>

                            <div className={styles.feedback} data-kind={feedback.kind} role="status" aria-live="polite">
                                <span className={styles.feedbackIcon} aria-hidden="true"><FeedbackIcon /></span>
                                <div><strong>{feedback.title}</strong><p>{feedback.text}</p></div>
                            </div>
                        </div>
                    </div>

                    <aside className={styles.sideColumn} aria-label="Game details">
                        <section className={styles.progressCard} aria-labelledby="progress-title">
                            <div className={styles.sideHeader}>
                                <div><p className={styles.cardEyebrow}>THIS ROUND</p><h2 className={styles.sideTitle} id="progress-title">Guess tracker</h2></div>
                                <span className={styles.sideIcon}><FiActivity aria-hidden="true" /></span>
                            </div>
                            <div className={styles.remainingBlock}>
                                <div className={styles.remainingText}><span>Attempts used</span><strong>{attempts.length}<small> / {difficulty.attempts}</small></strong></div>
                                <div className={styles.progressTrack} role="progressbar" aria-label="Attempts used" aria-valuemin="0" aria-valuemax={difficulty.attempts} aria-valuenow={attempts.length}>
                                    <span style={{ width: `${(attempts.length / difficulty.attempts) * 100}%` }} />
                                </div>
                            </div>
                            <div className={styles.historyHeading}><span>RECENT GUESSES</span><span>{attempts.length}</span></div>
                            {attempts.length ? (
                                <ol className={styles.guessHistory}>
                                    {attempts.map((attempt, index) => (
                                        <li className={styles.guessItem} data-kind={attempt.clue === "Correct" ? "win" : attempt.clue === "Too low" ? "low" : "high"} key={`${attempt.value}-${index}`}>
                                            <span className={styles.guessOrder}>{String(attempts.length - index).padStart(2, "0")}</span>
                                            <strong>{attempt.value}</strong>
                                            <span className={styles.guessClue}>{attempt.clue === "Too low" ? <><FiArrowUp aria-hidden="true" /> Higher</> : attempt.clue === "Too high" ? <><FiArrowDown aria-hidden="true" /> Lower</> : <><FiCheck aria-hidden="true" /> Found</>}</span>
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <div className={styles.emptyHistory}><span className={styles.emptyTarget}><FiTarget aria-hidden="true" /></span><p>No guesses yet</p><small>Your attempts will show up here.</small></div>
                            )}
                        </section>

                        <section className={styles.statsCard} aria-labelledby="stats-title">
                            <div className={styles.sideHeader}>
                                <div><p className={styles.cardEyebrow}>SESSION RECORD</p><h2 className={styles.sideTitle} id="stats-title">Your numbers</h2></div>
                                <span className={styles.sideIcon}><FiZap aria-hidden="true" /></span>
                            </div>
                            <div className={styles.statsGrid}>
                                <article className={styles.stat}><span>GAMES</span><strong>{stats.games}</strong></article>
                                <article className={styles.stat}><span>FOUND</span><strong>{stats.wins}</strong></article>
                                <article className={styles.stat}><span>MISSED</span><strong>{stats.losses}</strong></article>
                                <article className={styles.stat}><span>BEST</span><strong>{stats.best ?? "-"}</strong><small>{stats.best === 1 ? "guess" : "guesses"}</small></article>
                            </div>
                            <p className={styles.statsNote}>{stats.games ? `${Math.round((stats.wins / stats.games) * 100)}% win rate this session` : "Finish a game to start your session record."}</p>
                        </section>
                    </aside>
                </section>
            </main>
        </div>
    );
};

export default GuessTheNumber;