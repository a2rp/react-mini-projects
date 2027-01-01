import { useEffect, useMemo, useRef, useState } from "react";
import { FiArrowRight, FiActivity, FiClock, FiFlag, FiPause, FiPlay, FiRotateCcw, FiTarget, FiZap } from "react-icons/fi";
import heroArtwork from "./images/stopwatch-precision-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const formatTime = (milliseconds) => {
    const centiseconds = Math.floor(milliseconds / 10) % 100;
    const seconds = Math.floor(milliseconds / 1000) % 60;
    const minutes = Math.floor(milliseconds / 60000) % 60;
    const hours = Math.floor(milliseconds / 3600000);
    const clock = `${hours ? `${String(hours).padStart(2, "0")}:` : ""}${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
    return { clock, centiseconds: String(centiseconds).padStart(2, "0") };
};

const Stopwatch = () => {
    const [phase, setPhase] = useState("idle");
    const [elapsed, setElapsed] = useState(0);
    const [laps, setLaps] = useState([]);
    const startTimeRef = useRef(0);
    const baseElapsedRef = useRef(0);
    const intervalRef = useRef(null);
    const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
    const dialogRef = useRef(null);
    const cancelResetRef = useRef(null);
    const resetButtonRef = useRef(null);

    useEffect(() => {
        if (phase !== "running") return undefined;

        startTimeRef.current = performance.now();
        intervalRef.current = window.setInterval(() => {
            setElapsed(baseElapsedRef.current + performance.now() - startTimeRef.current);
        }, 25);

        return () => window.clearInterval(intervalRef.current);
    }, [phase]);

    useEffect(() => () => window.clearInterval(intervalRef.current), []);
    useEffect(() => {
        if (!isResetConfirmOpen) return undefined;

        const previousFocus = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        cancelResetRef.current?.focus();

        const handleDialogKeyDown = (event) => {
            if (event.key === "Escape") {
                setIsResetConfirmOpen(false);
                return;
            }
            if (event.key !== "Tab") return;

            const buttons = dialogRef.current?.querySelectorAll("button:not(:disabled)");
            if (!buttons?.length) return;
            const firstButton = buttons[0];
            const lastButton = buttons[buttons.length - 1];
            if (event.shiftKey && document.activeElement === firstButton) {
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
            if (previousFocus instanceof HTMLElement && previousFocus.isConnected && !previousFocus.disabled) {
                previousFocus.focus();
            }
        };
    }, [isResetConfirmOpen]);

    const currentElapsed = () => phase === "running"
        ? baseElapsedRef.current + performance.now() - startTimeRef.current
        : elapsed;

    const time = formatTime(elapsed);
    const fastestLap = useMemo(() => laps.reduce(
        (fastest, lap) => !fastest || lap.split < fastest.split ? lap : fastest,
        null,
    ), [laps]);
    const slowestLap = useMemo(() => laps.reduce(
        (slowest, lap) => !slowest || lap.split > slowest.split ? lap : slowest,
        null,
    ), [laps]);

    const start = () => {
        if (phase === "running") return;
        setPhase("running");
    };

    const pause = () => {
        if (phase !== "running") return;
        const stoppedAt = currentElapsed();
        baseElapsedRef.current = stoppedAt;
        setElapsed(stoppedAt);
        setPhase("paused");
    };

    const recordLap = () => {
        if (phase !== "running") return;
        const lapTime = currentElapsed();
        const previousLapTime = laps[0]?.total ?? 0;
        const lapNumber = laps.length + 1;
        setElapsed(lapTime);
        setLaps((current) => [{
            id: `${Date.now()}-${current.length}`,
            number: lapNumber,
            total: lapTime,
            split: lapTime - previousLapTime,
        }, ...current]);
    };

    const reset = () => {
        window.clearInterval(intervalRef.current);
        baseElapsedRef.current = 0;
        startTimeRef.current = 0;
        setElapsed(0);
        setLaps([]);
        setPhase("idle");
    };

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiClock /> MINI PROJECT 21 <span className={styles.heroDot} /> TIME, IN FOCUS</p>
                        <h1 className={styles.title}>Make every second <span>count.</span></h1>
                        <p className={styles.intro}>Start a precise timer, mark each lap, and compare your splits as they happen. Keep your focus on the moment and the pace.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#stopwatch-workspace">Start timing <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiFlag /> Save lap times</span><span><FiActivity /> Track your pace</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>PRECISION TIMER</span><span><i /> READY TO RUN</span></div><img className={styles.heroImage} src={heroArtwork} alt="A brushed silver stopwatch with a mint timing hand" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiTarget /></span><span><strong>Your next interval starts here</strong><small>Time it, lap it, review every split</small></span></div></div>
                </header>

                <ReactConcepts
                    summary="React state controls the stopwatch and lap list. A ref stores the start time between renders, an interval refreshes the display, and effect cleanup stops the timer when it is paused or the page changes."
                    concepts={["Stateful controls", "Refs for timing", "Interval cleanup", "Derived lap records"]}
                />

                <section className={styles.workspace} id="stopwatch-workspace" aria-labelledby="stopwatch-title">
                    <div className={styles.timerCard}>
                        <div className={styles.cardHeader}>
                            <div className={styles.cardHeading}>
                                <span className={styles.iconBox} aria-hidden="true"><FiClock /></span>
                                <div><p className={styles.cardEyebrow}>PRECISION TIMER</p><h2 className={styles.cardTitle} id="stopwatch-title">Your stopwatch</h2></div>
                            </div>
                            <span className={styles.statusBadge} data-phase={phase}><i aria-hidden="true" />{phase === "running" ? "RUNNING" : phase === "paused" ? "PAUSED" : "READY"}</span>
                        </div>

                        <div className={styles.timerFace} data-phase={phase}>
                            <span className={styles.timerLabel}><FiActivity aria-hidden="true" /> ELAPSED TIME</span>
                            <div className={styles.timeReadout} aria-label={`${time.clock} and ${time.centiseconds} hundredths of a second`}>
                                <span>{time.clock}</span><small>.{time.centiseconds}</small>
                            </div>
                            <span className={styles.timerHint}>{phase === "running" ? "Clock is counting" : phase === "paused" ? "Paused. Pick up where you left off." : "Ready when you are"}</span>
                            <div className={styles.timerOrbits} aria-hidden="true"><span /><span /><span /></div>
                        </div>

                        <div className={styles.controlRow}>
                            {phase === "running" ? (
                                <button className={`${styles.controlButton} ${styles.pauseButton}`} type="button" onClick={pause}>
                                    <FiPause aria-hidden="true" /><span>Pause</span>
                                </button>
                            ) : (
                                <button className={`${styles.controlButton} ${styles.startButton}`} type="button" onClick={start}>
                                    <FiPlay aria-hidden="true" /><span>{phase === "paused" ? "Resume" : "Start"}</span>
                                </button>
                            )}
                            <button className={`${styles.controlButton} ${styles.lapButton}`} type="button" onClick={recordLap} disabled={phase !== "running"}>
                                <FiFlag aria-hidden="true" /><span>Lap</span>
                            </button>
                            <button className={`${styles.controlButton} ${styles.resetButton}`} type="button" onClick={() => setIsResetConfirmOpen(true)} ref={resetButtonRef} disabled={phase === "idle" && elapsed === 0 && laps.length === 0}>
                                <FiRotateCcw aria-hidden="true" /><span>Reset</span>
                            </button>
                        </div>
                        <p className={styles.keyboardHint}><FiZap aria-hidden="true" /> Use the controls to start, pause, record laps, or reset your timer.</p>
                    </div>

                    <aside className={styles.sideColumn} aria-label="Lap details">
                        <section className={styles.summaryCard} aria-labelledby="summary-title">
                            <div className={styles.sideHeader}>
                                <div><p className={styles.cardEyebrow}>SESSION SNAPSHOT</p><h2 className={styles.sideTitle} id="summary-title">Timer stats</h2></div>
                                <span className={styles.sideIcon}><FiTarget aria-hidden="true" /></span>
                            </div>
                            <div className={styles.statsGrid}>
                                <article className={styles.stat}><span>LAPS</span><strong>{laps.length}</strong><small>recorded</small></article>
                                <article className={styles.stat}><span>FASTEST</span><strong>{fastestLap ? formatTime(fastestLap.split).clock : "--:--"}</strong><small>{fastestLap ? `Lap ${String(fastestLap.number).padStart(2, "0")}` : "No lap yet"}</small></article>
                                <article className={styles.stat}><span>SLOWEST</span><strong>{slowestLap ? formatTime(slowestLap.split).clock : "--:--"}</strong><small>{slowestLap ? `Lap ${String(slowestLap.number).padStart(2, "0")}` : "No lap yet"}</small></article>
                                <article className={styles.stat}><span>AVERAGE</span><strong>{laps.length ? formatTime(laps.reduce((sum, lap) => sum + lap.split, 0) / laps.length).clock : "--:--"}</strong><small>per lap</small></article>
                            </div>
                            <p className={styles.summaryNote}>Lap splits compare each lap with the one before it.</p>
                        </section>

                        <section className={styles.lapCard} aria-labelledby="laps-title">
                            <div className={styles.lapHeader}>
                                <div><p className={styles.cardEyebrow}>SPLIT HISTORY</p><h2 className={styles.sideTitle} id="laps-title">Lap times</h2></div>
                                <span className={styles.lapCount}>{laps.length} {laps.length === 1 ? "LAP" : "LAPS"}</span>
                            </div>
                            {laps.length ? (
                                <ol className={styles.lapList}>
                                    {laps.map((lap) => (
                                        <li className={styles.lapItem} key={lap.id} data-fastest={lap.id === fastestLap?.id}>
                                            <span className={styles.lapNumber}>{String(lap.number).padStart(2, "0")}</span>
                                            <span className={styles.lapName}>Lap {lap.number}{lap.id === fastestLap?.id && <small>BEST</small>}</span>
                                            <span className={styles.lapSplit}>{formatTime(lap.split).clock}<small>.{formatTime(lap.split).centiseconds}</small></span>
                                            <span className={styles.lapTotal}>{formatTime(lap.total).clock}<small>.{formatTime(lap.total).centiseconds}</small></span>
                                        </li>
                                    ))}
                                </ol>
                            ) : (
                                <div className={styles.emptyLaps}><span><FiFlag aria-hidden="true" /></span><p>No laps recorded</p><small>Start the timer and tap Lap to save a split.</small></div>
                            )}
                        </section>
                    </aside>
                </section>
            </main>
            {isResetConfirmOpen && (
                <div className={styles.modalOverlay} onMouseDown={(event) => {
                    if (event.target === event.currentTarget) setIsResetConfirmOpen(false);
                }}>
                    <section
                        className={styles.confirmDialog}
                        ref={dialogRef}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="reset-dialog-title"
                        aria-describedby="reset-dialog-description"
                    >
                        <span className={styles.confirmIcon} aria-hidden="true"><FiRotateCcw /></span>
                        <p className={styles.modalEyebrow}>RESET SESSION</p>
                        <h2 className={styles.confirmTitle} id="reset-dialog-title">Clear the stopwatch?</h2>
                        <p className={styles.confirmDescription} id="reset-dialog-description">This will clear the elapsed time and every lap recorded in this session.</p>
                        <div className={styles.modalActions}>
                            <button className={styles.keepButton} type="button" ref={cancelResetRef} onClick={() => setIsResetConfirmOpen(false)}>Keep session</button>
                            <button className={styles.confirmResetButton} type="button" onClick={() => {
                                reset();
                                setIsResetConfirmOpen(false);
                            }}>Reset timer</button>
                        </div>
                    </section>
                </div>
            )}
        </div>
    );
};

export default Stopwatch;