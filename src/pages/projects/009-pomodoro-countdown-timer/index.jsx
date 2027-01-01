import { useCallback, useEffect, useRef, useState } from "react";
import {
    FiArrowRight,
    FiClock,
    FiCoffee,
    FiPause,
    FiPlay,
    FiRefreshCw,
    FiVolume2,
    FiVolumeX,
    FiZap,
} from "react-icons/fi";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";
import heroArtwork from "./images/pomodoro-timer-hero.webp";

const MIN_MINUTES = 1;
const MAX_MINUTES = 120;
const TIMER_MODES = {
    focus: { label: "Focus", defaultMinutes: 25 },
    break: { label: "Break", defaultMinutes: 5 },
};

const clampMinutes = (value) =>
    Math.min(MAX_MINUTES, Math.max(MIN_MINUTES, Number(value) || MIN_MINUTES));

const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    return minutes + ":" + seconds;
};

const PomodoroTimer = () => {
    const [mode, setMode] = useState("focus");
    const [focusMinutes, setFocusMinutes] = useState(TIMER_MODES.focus.defaultMinutes);
    const [breakMinutes, setBreakMinutes] = useState(TIMER_MODES.break.defaultMinutes);
    const [remainingSeconds, setRemainingSeconds] = useState(
        TIMER_MODES.focus.defaultMinutes * 60,
    );
    const [sessionSeconds, setSessionSeconds] = useState(
        TIMER_MODES.focus.defaultMinutes * 60,
    );
    const [isRunning, setIsRunning] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);
    const [soundEnabled, setSoundEnabled] = useState(true);
    const deadlineRef = useRef(null);
    const audioContextRef = useRef(null);
    const soundEnabledRef = useRef(true);

    const configuredMinutes = mode === "focus" ? focusMinutes : breakMinutes;
    const configuredSeconds = configuredMinutes * 60;
    const progress = sessionSeconds
        ? Math.min(1, Math.max(0, remainingSeconds / sessionSeconds))
        : 0;
    const circumference = 2 * Math.PI * 92;

    const getAudioContext = useCallback(() => {
        if (!window.AudioContext) return null;
        if (!audioContextRef.current) {
            audioContextRef.current = new window.AudioContext();
        }
        return audioContextRef.current;
    }, []);

    const playAlert = useCallback(() => {
        if (!soundEnabledRef.current) return;

        try {
            const audioContext = getAudioContext();
            if (!audioContext) return;
            if (audioContext.state === "suspended") void audioContext.resume();

            const startAt = audioContext.currentTime;
            [0, 0.24, 0.48].forEach((offset, index) => {
                const oscillator = audioContext.createOscillator();
                const gain = audioContext.createGain();
                const toneStart = startAt + offset;

                oscillator.type = "sine";
                oscillator.frequency.setValueAtTime(index === 1 ? 660 : 880, toneStart);
                gain.gain.setValueAtTime(0.0001, toneStart);
                gain.gain.exponentialRampToValueAtTime(0.18, toneStart + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, toneStart + 0.2);
                oscillator.connect(gain);
                gain.connect(audioContext.destination);
                oscillator.start(toneStart);
                oscillator.stop(toneStart + 0.22);
            });
        } catch {
            // Keep the timer usable when audio playback is unavailable.
        }
    }, [getAudioContext]);

    useEffect(() => {
        if (!isRunning) return undefined;

        const intervalId = window.setInterval(() => {
            if (!deadlineRef.current) return;

            const nextRemaining = Math.max(
                0,
                Math.ceil((deadlineRef.current - Date.now()) / 1000),
            );
            setRemainingSeconds((current) =>
                current === nextRemaining ? current : nextRemaining,
            );

            if (nextRemaining === 0) {
                window.clearInterval(intervalId);
                deadlineRef.current = null;
                setIsRunning(false);
                setIsCompleted(true);
                playAlert();
            }
        }, 200);

        return () => window.clearInterval(intervalId);
    }, [isRunning, playAlert]);

    const startTimer = () => {
        const isFreshSession = remainingSeconds <= 0;
        const secondsToRun = isFreshSession ? configuredSeconds : remainingSeconds;
        deadlineRef.current = Date.now() + secondsToRun * 1000;
        setRemainingSeconds(secondsToRun);
        if (isFreshSession) setSessionSeconds(secondsToRun);
        setIsCompleted(false);
        setIsRunning(true);

        if (soundEnabledRef.current) {
            try {
                const audioContext = getAudioContext();
                if (audioContext && audioContext.state === "suspended") {
                    void audioContext.resume();
                }
            } catch {
                // Audio is optional when the browser does not support it.
            }
        }
    };

    const pauseTimer = () => {
        if (deadlineRef.current) {
            setRemainingSeconds(
                Math.max(0, Math.ceil((deadlineRef.current - Date.now()) / 1000)),
            );
        }
        deadlineRef.current = null;
        setIsRunning(false);
    };

    const resetTimer = () => {
        deadlineRef.current = null;
        setIsRunning(false);
        setIsCompleted(false);
        setRemainingSeconds(configuredSeconds);
        setSessionSeconds(configuredSeconds);
    };

    const selectMode = (nextMode) => {
        if (nextMode === mode) return;

        const nextSeconds =
            (nextMode === "focus" ? focusMinutes : breakMinutes) * 60;
        deadlineRef.current = null;
        setIsRunning(false);
        setIsCompleted(false);
        setMode(nextMode);
        setRemainingSeconds(nextSeconds);
        setSessionSeconds(nextSeconds);
    };

    const updateDuration = (durationMode, rawValue) => {
        const nextMinutes = clampMinutes(rawValue);

        if (durationMode === "focus") {
            setFocusMinutes(nextMinutes);
        } else {
            setBreakMinutes(nextMinutes);
        }

        if (!isRunning && durationMode === mode) {
            setRemainingSeconds(nextMinutes * 60);
            setSessionSeconds(nextMinutes * 60);
            setIsCompleted(false);
        }
    };

    const toggleSound = (event) => {
        const nextEnabled = event.target.checked;
        soundEnabledRef.current = nextEnabled;
        setSoundEnabled(nextEnabled);
    };

    const modeLabel = TIMER_MODES[mode].label;
    const formattedTime = formatTime(remainingSeconds);
    const statusMessage = isCompleted
        ? mode === "focus"
            ? "Focus session complete. Take a short break."
            : "Break complete. Ready to focus again?"
        : isRunning
            ? modeLabel + " session in progress. Keep going."
            : "Set your pace, then start a " + modeLabel.toLowerCase() + " session.";

    return (
        <div className={styles.page}>
            <main className={styles.container}>
    
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiZap aria-hidden="true" /> MINI PROJECT 09 <span className={styles.heroDot} /> FOCUS, THEN RESET</p>
                        <h1 className={styles.title}>Make time for <span>one thing.</span></h1>
                        <p className={styles.intro}>Set a focus session, choose a break length, and let the timer keep your rhythm. Pause when you need to and return when you are ready.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#timer-title"><span>Start a focus session</span><FiArrowRight aria-hidden="true" /></a>
                        <div className={styles.heroProof} aria-label="Timer features">
                            <span><FiZap aria-hidden="true" /> Focus and break modes</span>
                            <span><FiCoffee aria-hidden="true" /> Custom durations</span>
                            <span><FiVolume2 aria-hidden="true" /> Session alert</span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.heroVisualTop}><span><FiClock aria-hidden="true" /> FOCUS TIMER</span><span><i /> READY</span></div>
                        <img className={styles.heroImage} src={heroArtwork} alt="Mint and ivory focus timer beside a coffee cup and leaf" />
                        <div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiPlay aria-hidden="true" /></span><span><strong>Start at your own pace</strong><small>Focus sessions that fit your day</small></span></div>
                    </div>
                </header>              <ReactConcepts
                    summary="React state stores the selected session, custom durations, and timer controls. An effect updates the countdown against a deadline, while the Web Audio API plays a short alert when time is up."
                    concepts={["State and effects", "Countdown timing", "Web Audio API"]}
                />

                <div className={styles.workspace}>
                    <section className={styles.timerCard} aria-labelledby="timer-title">
                        <header className={styles.cardHeader}>
                            <div>
                                <p className={styles.cardEyebrow}>POMODORO TIMER</p>
                                <h2 className={styles.cardTitle} id="timer-title">
                                    Make time for focused work
                                </h2>
                            </div>
                            <span className={styles.runStatus + " " + (isRunning ? styles.runStatusActive : "")}>
                                <span aria-hidden="true" />
                                {isRunning ? "Running" : isCompleted ? "Complete" : "Ready"}
                            </span>
                        </header>

                        <div className={styles.timerBody}>
                            <div className={styles.modeSwitch} role="group" aria-label="Timer session">
                                <button
                                    className={styles.modeButton + " " + (mode === "focus" ? styles.modeButtonActive : "")}
                                    type="button"
                                    aria-pressed={mode === "focus"}
                                    onClick={() => selectMode("focus")}
                                >
                                    <FiZap aria-hidden="true" />
                                    Focus
                                </button>
                                <button
                                    className={styles.modeButton + " " + (mode === "break" ? styles.modeButtonActive : "")}
                                    type="button"
                                    aria-pressed={mode === "break"}
                                    onClick={() => selectMode("break")}
                                >
                                    <FiCoffee aria-hidden="true" />
                                    Break
                                </button>
                            </div>

                            <div
                                className={styles.timerDial}
                                role="img"
                                aria-label={modeLabel + " timer, " + formattedTime + " remaining"}
                            >
                                <svg className={styles.progressRing} viewBox="0 0 220 220" aria-hidden="true">
                                    <circle className={styles.progressTrack} cx="110" cy="110" r="92" />
                                    <circle
                                        className={styles.progressValue}
                                        cx="110"
                                        cy="110"
                                        r="92"
                                        style={{
                                            strokeDasharray: circumference,
                                            strokeDashoffset: circumference * (1 - progress),
                                        }}
                                    />
                                </svg>
                                <div className={styles.timerReadout} aria-hidden="true">
                                    <span className={styles.timeValue}>{formattedTime}</span>
                                    <span className={styles.timeCaption}>
                                        {mode === "focus" ? "FOCUS TIME" : "BREAK TIME"}
                                    </span>
                                </div>
                            </div>

                            <p className={styles.statusMessage} role="status" aria-live="polite">
                                {statusMessage}
                            </p>

                            <div className={styles.controls}>
                                {isRunning ? (
                                    <button
                                        className={styles.primaryButton}
                                        type="button"
                                        onClick={pauseTimer}
                                    >
                                        <FiPause aria-hidden="true" />
                                        Pause
                                    </button>
                                ) : (
                                    <button
                                        className={styles.primaryButton}
                                        type="button"
                                        onClick={startTimer}
                                    >
                                        <FiPlay aria-hidden="true" />
                                        {isCompleted || remainingSeconds === 0 ? "Start again" : "Start"}
                                    </button>
                                )}
                                <button
                                    className={styles.secondaryButton}
                                    type="button"
                                    onClick={resetTimer}
                                >
                                    <FiRefreshCw aria-hidden="true" />
                                    Reset
                                </button>
                            </div>
                        </div>
                    </section>

                    <aside className={styles.settingsCard} aria-labelledby="settings-title">
                        <span className={styles.settingsIcon} aria-hidden="true">
                            <FiZap />
                        </span>
                        <p className={styles.cardEyebrow}>MAKE IT YOURS</p>
                        <h2 className={styles.cardTitle} id="settings-title">Session lengths</h2>

                        <div className={styles.durationFields}>
                            <label className={styles.durationField}>
                                <span>
                                    <FiZap aria-hidden="true" />
                                    Focus
                                </span>
                                <span className={styles.inputWrap}>
                                    <input
                                        type="number"
                                        min={MIN_MINUTES}
                                        max={MAX_MINUTES}
                                        step="1"
                                        value={focusMinutes}
                                        onChange={(event) => updateDuration("focus", event.target.value)}
                                        aria-label="Focus session length in minutes"
                                    />
                                    <span>min</span>
                                </span>
                            </label>
                            <label className={styles.durationField}>
                                <span>
                                    <FiCoffee aria-hidden="true" />
                                    Break
                                </span>
                                <span className={styles.inputWrap}>
                                    <input
                                        type="number"
                                        min={MIN_MINUTES}
                                        max={MAX_MINUTES}
                                        step="1"
                                        value={breakMinutes}
                                        onChange={(event) => updateDuration("break", event.target.value)}
                                        aria-label="Break length in minutes"
                                    />
                                    <span>min</span>
                                </span>
                            </label>
                        </div>
                        <p className={styles.fieldHint}>
                            Choose a length from 1 to 120 minutes. Changes update an idle session
                            and apply to a running session after you reset it.
                        </p>

                        <label className={styles.soundSetting}>
                            <span className={styles.soundCopy}>
                                <span className={styles.soundIcon} aria-hidden="true">
                                    {soundEnabled ? <FiVolume2 /> : <FiVolumeX />}
                                </span>
                                <span>
                                    <span className={styles.soundTitle}>Sound alert</span>
                                    <span className={styles.soundDescription}>
                                        Play a tone when time is up
                                    </span>
                                </span>
                            </span>
                            <input
                                className={styles.soundInput}
                                type="checkbox"
                                role="switch"
                                checked={soundEnabled}
                                onChange={toggleSound}
                                aria-label="Sound alert"
                            />
                            <span className={styles.switchTrack} aria-hidden="true">
                                <span />
                            </span>
                        </label>

                        <div className={styles.tip}>
                            <span className={styles.tipLabel}>A SIMPLE RHYTHM</span>
                            <p>Focus on one task, take a breather, then begin another session.</p>
                        </div>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default PomodoroTimer;