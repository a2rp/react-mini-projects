import { useEffect, useMemo, useRef, useState } from "react";
import {
    FiArrowRight,
    FiActivity,
    FiBarChart2,
    FiClock,
    FiRefreshCw,
    FiTarget,
    FiTrendingUp,
    FiZap,
} from "react-icons/fi";
import heroArtwork from "./images/flip-lab-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const BATCH_OPTIONS = [1, 3, 5, 10];
const HISTORY_LIMIT = 6;
const randomSide = () => Math.random() < 0.5 ? "heads" : "tails";
const countSide = (flips, side) => flips.filter((flip) => flip === side).length;

const FlipLab = () => {
    const [batchSize, setBatchSize] = useState(1);
    const [calledSide, setCalledSide] = useState(null);
    const [lastOutcome, setLastOutcome] = useState(null);
    const [pendingOutcome, setPendingOutcome] = useState(null);
    const [isFlipping, setIsFlipping] = useState(false);
    const [history, setHistory] = useState([]);
    const [stats, setStats] = useState({
        flips: 0,
        heads: 0,
        tails: 0,
        calls: 0,
        correctCalls: 0,
        streakSide: null,
        streak: 0,
        bestStreak: 0,
    });
    const [announcement, setAnnouncement] = useState("Choose a side or leave it to chance, then flip.");
    const flipTimer = useRef(null);

    useEffect(() => () => window.clearTimeout(flipTimer.current), []);

    const headRate = useMemo(() => stats.flips ? Math.round((stats.heads / stats.flips) * 100) : null, [stats.flips, stats.heads]);
    const callAccuracy = useMemo(() => stats.calls ? Math.round((stats.correctCalls / stats.calls) * 100) : null, [stats.calls, stats.correctCalls]);

    const flip = () => {
        if (isFlipping) return;
        const outcomes = Array.from({ length: batchSize }, randomSide);
        const finalOutcome = outcomes[outcomes.length - 1];
        const batchHeads = countSide(outcomes, "heads");
        const batchTails = outcomes.length - batchHeads;
        const correctCalls = calledSide ? countSide(outcomes, calledSide) : 0;

        setPendingOutcome(finalOutcome);
        setIsFlipping(true);
        setAnnouncement("The coin is in the air.");
        window.clearTimeout(flipTimer.current);
        flipTimer.current = window.setTimeout(() => {
            setLastOutcome(finalOutcome);
            setHistory((current) => [{
                id: `${Date.now()}-${current.length}`,
                number: stats.flips + outcomes.length,
                outcomes,
                calledSide,
                correctCalls,
            }, ...current].slice(0, HISTORY_LIMIT));
            setStats((current) => {
                let streakSide = current.streakSide;
                let streak = current.streak;
                let bestStreak = current.bestStreak;
                outcomes.forEach((outcome) => {
                    if (outcome === streakSide) streak += 1;
                    else { streakSide = outcome; streak = 1; }
                    bestStreak = Math.max(bestStreak, streak);
                });
                return {
                    ...current,
                    flips: current.flips + outcomes.length,
                    heads: current.heads + batchHeads,
                    tails: current.tails + batchTails,
                    calls: current.calls + (calledSide ? outcomes.length : 0),
                    correctCalls: current.correctCalls + correctCalls,
                    streakSide,
                    streak,
                    bestStreak,
                };
            });
            setPendingOutcome(null);
            setIsFlipping(false);
            setAnnouncement(`${outcomes.length} ${outcomes.length === 1 ? "flip" : "flips"} complete. ${batchHeads} heads and ${batchTails} tails.`);
        }, 850);
    };

    const resetSession = () => {
        window.clearTimeout(flipTimer.current);
        setBatchSize(1);
        setCalledSide(null);
        setLastOutcome(null);
        setPendingOutcome(null);
        setIsFlipping(false);
        setHistory([]);
        setStats({ flips: 0, heads: 0, tails: 0, calls: 0, correctCalls: 0, streakSide: null, streak: 0, bestStreak: 0 });
        setAnnouncement("Session cleared. Ready for a fresh flip.");
    };

    const coinSide = pendingOutcome || lastOutcome || "heads";
    const coinStyle = { "--flip-target": pendingOutcome === "tails" ? "1620deg" : "1440deg" };

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiActivity /> MINI PROJECT 18 <span className={styles.heroDot} /> FLIP LAB</p>
                        <h1 className={styles.title}>Test your hunch. <span>Track the odds.</span></h1>
                        <p className={styles.intro}>Flip a coin, call the outcome, and watch your streak take shape. A little probability experiment with a satisfying toss.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#flip-table">Start flipping <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiActivity /> Track your record</span><span><FiZap /> Keep a streak alive</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>PROBABILITY PLAYGROUND</span><span><i /> SESSION READY</span></div><img className={styles.heroImage} src={heroArtwork} alt="A brass coin poised on edge above a glowing probability field" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiZap /></span><span><strong>Heads or tails?</strong><small>Make a call, then see how it lands</small></span></div></div>
                </header>

                <ReactConcepts
                    summary="React state tracks each flip session, predictions, and streaks. Array methods simulate batches of coin tosses, while derived percentages turn the results into a live summary."
                    concepts={["Stateful interactions", "Array simulation", "Derived statistics", "Conditional rendering"]}
                />

                <section className={styles.workspace} aria-labelledby="flip-title">
                    <div className={styles.flipPanel} id="flip-table">
                        <div className={styles.panelHeader}>
                            <div className={styles.panelHeading}>
                                <span className={styles.panelIcon} aria-hidden="true"><FiZap /></span>
                                <div><p className={styles.cardEyebrow}>THE TOSS TABLE</p><h2 className={styles.panelTitle} id="flip-title">Call it in the air</h2></div>
                            </div>
                            <button className={styles.resetButton} type="button" onClick={resetSession} disabled={isFlipping}><FiRefreshCw aria-hidden="true" /><span>Reset</span></button>
                        </div>

                        <div className={styles.controls}>
                            <div className={styles.controlGroup}>
                                <span className={styles.controlLabel}>YOUR CALL <small>Optional</small></span>
                                <div className={styles.choiceGroup} role="group" aria-label="Choose your predicted side">
                                    {[{ value: "heads", label: "Heads", marker: "H" }, { value: "tails", label: "Tails", marker: "T" }].map(({ value, label, marker }) => (
                                        <button className={`${styles.callButton} ${calledSide === value ? styles.callSelected : ""}`} type="button" key={value} aria-pressed={calledSide === value} disabled={isFlipping} onClick={() => setCalledSide((current) => current === value ? null : value)}>
                                            <span aria-hidden="true">{marker}</span>{label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className={styles.controlGroup}>
                                <span className={styles.controlLabel}>FLIPS PER BATCH</span>
                                <div className={styles.batchOptions} role="group" aria-label="Number of coin flips">
                                    {BATCH_OPTIONS.map((count) => <button className={`${styles.batchButton} ${batchSize === count ? styles.batchSelected : ""}`} key={count} type="button" aria-pressed={batchSize === count} disabled={isFlipping} onClick={() => setBatchSize(count)}>{count === 1 ? "1 flip" : `${count} flips`}</button>)}
                                </div>
                            </div>
                        </div>

                        <div className={styles.tossTable}>
                            <span className={styles.tableOrnament} aria-hidden="true" />
                            <div className={styles.tableTopline}>
                                <span><FiActivity aria-hidden="true" /> {stats.flips ? `${String(stats.flips).padStart(3, "0")} FLIPS LOGGED` : "A FRESH SESSION"}</span>
                                <span className={styles.fairLabel}><i aria-hidden="true" /> FAIR 50 / 50</span>
                            </div>
                            <div className={styles.coinStage}>
                                <span className={styles.coinShadow} aria-hidden="true" />
                                <div className={`${styles.coin} ${isFlipping ? styles.coinFlipping : ""}`} data-result={coinSide} style={coinStyle} aria-label={lastOutcome ? `Last result: ${lastOutcome}` : "Coin ready to flip"}>
                                    <div className={styles.coinFace + " " + styles.headsFace} aria-hidden="true">
                                        <span className={styles.coinTopLabel}>FLIP LAB</span><strong>H</strong><span className={styles.coinBottomLabel}>HEADS</span><i />
                                    </div>
                                    <div className={styles.coinFace + " " + styles.tailsFace} aria-hidden="true">
                                        <span className={styles.coinTopLabel}>FLIP LAB</span><strong>T</strong><span className={styles.coinBottomLabel}>TAILS</span><i />
                                    </div>
                                </div>
                            </div>
                            <div className={styles.outcomeLine} aria-live="polite">
                                <span className={styles.resultPill} data-result={lastOutcome || "waiting"}>{isFlipping ? "IN THE AIR" : lastOutcome ? lastOutcome.toUpperCase() : "READY"}</span>
                                <p>{isFlipping ? "Let it land..." : lastOutcome ? `Last toss came up ${lastOutcome}.` : "Make a call, or let the coin decide."}</p>
                            </div>
                            <div className={styles.flipActionRow}>
                                <p className={styles.fairNote}>Each toss is independent. A previous result does not change the next one.</p>
                                <button className={styles.flipButton} type="button" onClick={flip} disabled={isFlipping} aria-busy={isFlipping}>
                                    {isFlipping ? <span className={styles.spinner} aria-hidden="true" /> : <FiRefreshCw aria-hidden="true" />}
                                    <span>{isFlipping ? "Flipping..." : batchSize === 1 ? "Flip coin" : `Flip ${batchSize} coins`}</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <aside className={styles.scorePanel} aria-labelledby="session-title">
                        <div className={styles.scoreHeader}><div><p className={styles.cardEyebrow}>SESSION SCORE</p><h2 className={styles.scoreTitle} id="session-title">Your results</h2></div><span className={styles.scoreBadge}><FiBarChart2 aria-hidden="true" /> LIVE</span></div>
                        <div className={styles.scoreGrid}>
                            <article className={styles.scoreCard}><span className={styles.scoreIcon}><FiActivity aria-hidden="true" /></span><span className={styles.scoreLabel}>TOTAL FLIPS</span><strong>{stats.flips}</strong><small>this session</small></article>
                            <article className={styles.scoreCard}><span className={`${styles.scoreIcon} ${styles.headsIcon}`}>H</span><span className={styles.scoreLabel}>HEADS</span><strong>{stats.heads}</strong><small>{headRate === null ? "No flips yet" : `${headRate}% of flips`}</small></article>
                            <article className={styles.scoreCard}><span className={`${styles.scoreIcon} ${styles.tailsIcon}`}>T</span><span className={styles.scoreLabel}>TAILS</span><strong>{stats.tails}</strong><small>{headRate === null ? "No flips yet" : `${100 - headRate}% of flips`}</small></article>
                            <article className={styles.scoreCard}><span className={styles.scoreIcon}><FiTrendingUp aria-hidden="true" /></span><span className={styles.scoreLabel}>BEST STREAK</span><strong>{stats.bestStreak || 0}</strong><small>{stats.bestStreak ? "same side in a row" : "Build a streak"}</small></article>
                            <article className={styles.scoreCard}><span className={styles.scoreIcon}><FiTarget aria-hidden="true" /></span><span className={styles.scoreLabel}>CALL ACCURACY</span><strong>{callAccuracy === null ? "-" : `${callAccuracy}%`}</strong><small>{stats.calls ? `${stats.correctCalls} correct calls` : "Call heads or tails"}</small></article>
                            <article className={styles.scoreCard}><span className={styles.scoreIcon}><FiClock aria-hidden="true" /></span><span className={styles.scoreLabel}>CURRENT RUN</span><strong>{stats.streak || 0}</strong><small>{stats.streakSide ? `${stats.streakSide} in a row` : "Waiting for a result"}</small></article>
                        </div>
                        <div className={styles.probabilityNote}><span className={styles.probabilityRing} aria-hidden="true">Ã‚Â½</span><p><strong>Chance stays even</strong><span>Heads and tails each have a 50% chance on every fair flip.</span></p></div>
                    </aside>

                    <section className={styles.historyPanel} aria-labelledby="history-title">
                        <div className={styles.historyHeader}>
                            <div className={styles.historyHeading}><span className={styles.historyIcon}><FiClock aria-hidden="true" /></span><div><p className={styles.cardEyebrow}>THE FLIP LOG</p><h2 className={styles.panelTitle} id="history-title">Recent batches</h2></div></div>
                            <span className={styles.historyCount}>{history.length} / {HISTORY_LIMIT}</span>
                        </div>
                        {history.length ? (
                            <ol className={styles.historyList}>
                                {history.map((batch) => (
                                    <li className={styles.historyItem} key={batch.id}>
                                        <span className={styles.batchNumber}>#{String(batch.number).padStart(3, "0")}</span>
                                        <div className={styles.historyOutcomes} aria-label={batch.outcomes.map((outcome) => outcome === "heads" ? "H" : "T").join(", ")}>
                                            {batch.outcomes.map((outcome, index) => <span className={styles.outcomeCoin} data-result={outcome} key={`${batch.id}-${index}`} title={outcome}>{outcome === "heads" ? "H" : "T"}</span>)}
                                        </div>
                                        <span className={styles.batchSummary}><strong>{countSide(batch.outcomes, "heads")}H</strong><i />{countSide(batch.outcomes, "tails")}T</span>
                                        {batch.calledSide && <span className={styles.batchCall}>{batch.correctCalls}/{batch.outcomes.length} calls</span>}
                                    </li>
                                ))}
                            </ol>
                        ) : (
                            <div className={styles.historyEmpty}><span aria-hidden="true">H / T</span><p>Your flip batches will appear here.</p><small>Start with a single toss or run a batch.</small></div>
                        )}
                    </section>
                    <p className={styles.srOnly} role="status" aria-live="polite">{announcement}</p>
                </section>
            </main>
        </div>
    );
};

export default FlipLab;