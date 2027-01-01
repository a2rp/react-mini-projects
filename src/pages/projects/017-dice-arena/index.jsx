import { useEffect, useMemo, useRef, useState } from "react";
import {
    FiArrowRight,
    FiActivity,
    FiClock,
    FiLayers,
    FiRotateCcw,
    FiShuffle,
    FiZap,
} from "react-icons/fi";
import heroArtwork from "./images/dice-arena-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const MAX_DICE = 6;
const INITIAL_DICE = 5;
const HISTORY_LIMIT = 6;
const PIP_POSITIONS = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
};

const randomFace = () => Math.floor(Math.random() * 6) + 1;
const createDice = (count) => Array.from({ length: count }, (_, index) => ({
    id: index + 1,
    value: randomFace(),
    held: false,
}));

const Die = ({ die, index, onToggle, disabled, compact = false }) => (
    <button
        className={`${styles.die} ${die.held ? styles.heldDie : ""} ${compact ? styles.compactDie : ""}`}
        type="button"
        onClick={onToggle}
        disabled={disabled}
        aria-pressed={die.held}
        aria-label={`Die ${index + 1}, showing ${die.value}${die.held ? ", held" : ", not held"}. ${die.held ? "Release" : "Hold"} this die.`}
        title={die.held ? "Click to release this die" : "Click to hold this die"}
    >
        <span className={styles.pipGrid} aria-hidden="true">
            {Array.from({ length: 9 }, (_, pipIndex) => (
                <span
                    className={`${styles.pip} ${PIP_POSITIONS[die.value].includes(pipIndex) ? styles.visiblePip : ""}`}
                    key={pipIndex}
                />
            ))}
        </span>
        {!compact && <span className={styles.dieCaption}>{die.held ? "HELD" : `DIE ${String(index + 1).padStart(2, "0")}`}</span>}
    </button>
);

const DiceArena = () => {
    const [dice, setDice] = useState(() => createDice(INITIAL_DICE));
    const [history, setHistory] = useState([]);
    const [isRolling, setIsRolling] = useState(false);
    const [hasRolled, setHasRolled] = useState(false);
    const [rollCount, setRollCount] = useState(0);
    const [announcement, setAnnouncement] = useState("Ready when you are. Choose your dice and roll.");
    const rollTimer = useRef(null);

    useEffect(() => () => window.clearTimeout(rollTimer.current), []);

    const total = useMemo(() => dice.reduce((sum, die) => sum + die.value, 0), [dice]);
    const heldCount = useMemo(() => dice.filter((die) => die.held).length, [dice]);
    const bestTotal = useMemo(() => {
        const matchingRolls = history.filter((roll) => roll.diceCount === dice.length);
        return matchingRolls.length ? Math.max(...matchingRolls.map((roll) => roll.total)) : 0;
    }, [dice.length, history]);

    const changeDiceCount = (count) => {
        setDice((current) => {
            if (count <= current.length) return current.slice(0, count).map((die) => ({ ...die, held: false }));
            return [...current.map((die) => ({ ...die, held: false })), ...createDice(count - current.length).map((die, index) => ({ ...die, id: current.length + index + 1 }))];
        });
        setHasRolled(false);
        setAnnouncement(`Ready to roll ${count} ${count === 1 ? "die" : "dice"}.`);
    };

    const toggleHold = (id) => {
        setDice((current) => current.map((die) => die.id === id ? { ...die, held: !die.held } : die));
    };

    const releaseAll = () => {
        setDice((current) => current.map((die) => ({ ...die, held: false })));
        setAnnouncement("All dice released.");
    };

    const roll = () => {
        if (isRolling || dice.every((die) => die.held)) return;
        setIsRolling(true);
        setAnnouncement("Rolling the dice.");
        window.clearTimeout(rollTimer.current);
        rollTimer.current = window.setTimeout(() => {
            const nextDice = dice.map((die) => die.held ? die : { ...die, value: randomFace() });
            const nextTotal = nextDice.reduce((sum, die) => sum + die.value, 0);
            const nextRollNumber = rollCount + 1;
            setDice(nextDice);
            setHasRolled(true);
            setRollCount(nextRollNumber);
            setHistory((current) => [{
                id: `${Date.now()}-${nextRollNumber}`,
                number: nextRollNumber,
                diceCount: nextDice.length,
                values: nextDice.map((die) => die.value),
                total: nextTotal,
            }, ...current].slice(0, HISTORY_LIMIT));
            setIsRolling(false);
            setAnnouncement(`Roll ${nextRollNumber} complete. Total: ${nextTotal}.`);
        }, 650);
    };

    const reset = () => {
        window.clearTimeout(rollTimer.current);
        setDice(createDice(INITIAL_DICE));
        setHistory([]);
        setRollCount(0);
        setHasRolled(false);
        setIsRolling(false);
        setAnnouncement("New game ready. Five fresh dice are on the table.");
    };

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiShuffle /> MINI PROJECT 17 <span className={styles.heroDot} /> ROLL TABLE</p>
                        <h1 className={styles.title}>A little chance. <span>A lot of fun.</span></h1>
                        <p className={styles.intro}>Set your dice, roll for a new total, and hold the faces you want to keep. Your recent throws stay close as the game unfolds.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#dice-table">Take your place <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiLayers /> Custom dice count</span><span><FiActivity /> Roll history</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>THE DICE ARE SET</span><span><i /> TABLE OPEN</span></div><img className={styles.heroImage} src={heroArtwork} alt="Ivory dice with violet pips on a softly lit game table" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiZap /></span><span><strong>Ready when you are</strong><small>Roll, hold, and try your luck again</small></span></div></div>
                </header>

                <ReactConcepts
                    summary="React state manages each die, held faces, roll progress, and recent results. Array mapping keeps the dice controls in sync, while derived totals update from the current roll."
                    concepts={["Array state", "Random values", "Derived totals", "Conditional UI"]}
                />

                <section className={styles.game} aria-labelledby="table-title">
                    <div className={styles.gameHeader}>
                        <div className={styles.gameHeading}>
                            <span className={styles.gameIcon} aria-hidden="true"><FiLayers /></span>
                            <div>
                                <p className={styles.cardEyebrow}>THE ROLL TABLE</p>
                                <h2 className={styles.gameTitle} id="table-title">Make your roll</h2>
                            </div>
                        </div>
                        <button className={styles.resetButton} type="button" onClick={reset} disabled={isRolling}>
                            <FiRotateCcw aria-hidden="true" /><span>New game</span>
                        </button>
                    </div>

                    <div className={styles.controls}>
                        <div className={styles.countControl} role="group" aria-label="Number of dice">
                            <span className={styles.controlLabel}>DICE IN PLAY</span>
                            <div className={styles.countOptions}>
                                {Array.from({ length: MAX_DICE }, (_, index) => index + 1).map((count) => (
                                    <button
                                        className={`${styles.countButton} ${dice.length === count ? styles.selectedCount : ""}`}
                                        key={count}
                                        type="button"
                                        aria-pressed={dice.length === count}
                                        disabled={isRolling}
                                        onClick={() => changeDiceCount(count)}
                                    >{count}</button>
                                ))}
                            </div>
                        </div>
                        <div className={styles.holdSummary}>
                            <span className={styles.controlLabel}>HELD</span>
                            <strong>{heldCount} <span>of {dice.length}</span></strong>
                            {heldCount > 0 && <button className={styles.releaseButton} type="button" onClick={releaseAll} disabled={isRolling}>Release all</button>}
                        </div>
                    </div>

                    <div className={`${styles.felt} ${isRolling ? styles.isRolling : ""}`}>
                        <div className={styles.feltTopline}>
                            <span><FiActivity aria-hidden="true" /> {hasRolled ? `ROLL ${String(rollCount).padStart(2, "0")}` : "READY TO PLAY"}</span>
                            <span className={styles.liveDot}><i aria-hidden="true" /> {isRolling ? "Rolling" : "Table open"}</span>
                        </div>
                        <div className={styles.diceTray} aria-label={`${dice.length} dice`}>
                            {dice.map((die, index) => (
                                <Die
                                    die={die}
                                    index={index}
                                    key={die.id}
                                    onToggle={() => toggleHold(die.id)}
                                    disabled={isRolling}
                                />
                            ))}
                        </div>
                        <div className={styles.rollActions}>
                            <p className={styles.tableHint}>
                                {isRolling ? "Let the dice settle..." : heldCount ? "Held dice stay put. Roll the rest." : "Select a die to hold its face between rolls."}
                            </p>
                            <button className={styles.rollButton} type="button" onClick={roll} disabled={isRolling || heldCount === dice.length} aria-busy={isRolling}>
                                {isRolling ? <span className={styles.spinner} aria-hidden="true" /> : <FiShuffle aria-hidden="true" />}
                                <span>{isRolling ? "Rolling..." : "Roll dice"}</span>
                                {!isRolling && <FiZap className={styles.buttonAccent} aria-hidden="true" />}
                            </button>
                        </div>
                    </div>

                    <div className={styles.stats} aria-label="Roll statistics">
                        <article className={styles.statCard}>
                            <span className={styles.statIcon}><FiActivity aria-hidden="true" /></span>
                            <div><span className={styles.statLabel}>CURRENT TOTAL</span><strong>{hasRolled ? total : "-"}</strong></div>
                        </article>
                        <article className={styles.statCard}>
                            <span className={styles.statIcon}><FiZap aria-hidden="true" /></span>
                            <div><span className={styles.statLabel}>BEST WITH {dice.length} DICE</span><strong>{bestTotal || "-"}</strong></div>
                        </article>
                        <article className={styles.statCard}>
                            <span className={styles.statIcon}><FiClock aria-hidden="true" /></span>
                            <div><span className={styles.statLabel}>TOTAL ROLLS</span><strong>{rollCount}</strong></div>
                        </article>
                    </div>

                    <section className={styles.history} aria-labelledby="history-title">
                        <div className={styles.historyHeader}>
                            <div><p className={styles.cardEyebrow}>THE PAPER TRAIL</p><h3 className={styles.historyTitle} id="history-title">Recent rolls</h3></div>
                            <span className={styles.historyCount}>{history.length} of {HISTORY_LIMIT}</span>
                        </div>
                        {history.length ? (
                            <ol className={styles.historyList}>
                                {history.map((item) => (
                                    <li className={styles.historyItem} key={item.id}>
                                        <span className={styles.historyNumber}>#{String(item.number).padStart(2, "0")}</span>
                                        <div className={styles.historyDice} aria-label={`${item.diceCount} dice: ${item.values.join(", ")}`}>
                                            {item.values.map((value, index) => <Die key={`${item.id}-${index}`} die={{ id: index, value, held: false }} index={index} compact disabled />)}
                                        </div>
                                        <span className={styles.historyTotal}>{item.total}<small>total</small></span>
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <div className={styles.historyEmpty}>
                                <span aria-hidden="true"><FiClock /></span>
                                <p>Your throws will show up here.</p>
                                <small>Roll the dice to start a session.</small>
                            </div>
                        )}
                    </section>
                    <p className={styles.srOnly} role="status" aria-live="polite">{announcement}</p>
                </section>
            </main>
        </div>
    );
};

export default DiceArena;