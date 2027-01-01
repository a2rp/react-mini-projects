import { useEffect, useRef, useState } from "react";
import {
    FiArrowRight,
    FiActivity,
    FiAward,
    FiCpu,
    FiRefreshCw,
    FiTarget,
    FiZap,
} from "react-icons/fi";
import { FaHandPaper, FaHandRock, FaHandScissors } from "react-icons/fa";
import heroArtwork from "./images/rps-arena-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const MOVES = [
    { id: "rock", label: "Rock", icon: FaHandRock, beats: "Scissors" },
    { id: "paper", label: "Paper", icon: FaHandPaper, beats: "Rock" },
    { id: "scissors", label: "Scissors", icon: FaHandScissors, beats: "Paper" },
];

const MoveGlyph = ({ move, className }) => {
    const Icon = move.icon;
    return <Icon className={className} aria-hidden='true' />;
};

const BEST_OF_OPTIONS = [3, 5, 7];
const HISTORY_LIMIT = 7;
const REVEAL_DELAY = 700;

const getRoundResult = (player, computer) => {
    if (player === computer) return "draw";
    const playerMove = MOVES.find((move) => move.id === player);
    return playerMove.beats.toLowerCase() === computer ? "win" : "loss";
};

const getRandomMove = () => MOVES[Math.floor(Math.random() * MOVES.length)].id;

const RockPaperScissors = () => {
    const [bestOf, setBestOf] = useState(3);
    const [roundNumber, setRoundNumber] = useState(0);
    const [score, setScore] = useState({ player: 0, computer: 0, draws: 0 });
    const [phase, setPhase] = useState("ready");
    const [playerMove, setPlayerMove] = useState(null);
    const [computerMove, setComputerMove] = useState(null);
    const [roundResult, setRoundResult] = useState(null);
    const [history, setHistory] = useState([]);
    const [record, setRecord] = useState({ wins: 0, losses: 0, draws: 0 });
    const [winStreak, setWinStreak] = useState(0);
    const [bestWinStreak, setBestWinStreak] = useState(0);
    const [announcement, setAnnouncement] = useState("Choose a move to start the match.");
    const revealTimer = useRef(null);

    useEffect(() => () => window.clearTimeout(revealTimer.current), []);

    const targetScore = Math.ceil(bestOf / 2);
    const matchWinner = score.player >= targetScore
        ? "player"
        : score.computer >= targetScore
            ? "computer"
            : null;

    const playRound = (move) => {
        if (phase === "thinking" || phase === "complete") return;

        window.clearTimeout(revealTimer.current);
        setPlayerMove(move);
        setComputerMove(null);
        setRoundResult(null);
        setPhase("thinking");
        setAnnouncement("You chose " + move + ". The computer is choosing its move.");

        revealTimer.current = window.setTimeout(() => {
            const computer = getRandomMove();
            const result = getRoundResult(move, computer);
            const nextRound = roundNumber + 1;

            setComputerMove(computer);
            setRoundResult(result);
            setRoundNumber(nextRound);
            setScore((current) => ({
                player: current.player + (result === "win" ? 1 : 0),
                computer: current.computer + (result === "loss" ? 1 : 0),
                draws: current.draws + (result === "draw" ? 1 : 0),
            }));
            setRecord((current) => ({
                ...current,
                wins: current.wins + (result === "win" ? 1 : 0),
                losses: current.losses + (result === "loss" ? 1 : 0),
                draws: current.draws + (result === "draw" ? 1 : 0),
            }));

            const nextStreak = result === "win" ? winStreak + 1 : 0;
            setWinStreak(nextStreak);
            setBestWinStreak((best) => Math.max(best, nextStreak));
            setHistory((current) => [{
                id: String(Date.now()) + "-" + nextRound,
                round: nextRound,
                player: move,
                computer,
                result,
            }, ...current].slice(0, HISTORY_LIMIT));

            const nextPlayerScore = score.player + (result === "win" ? 1 : 0);
            const nextComputerScore = score.computer + (result === "loss" ? 1 : 0);
            const winner = nextPlayerScore >= targetScore
                ? "player"
                : nextComputerScore >= targetScore
                    ? "computer"
                    : null;

            if (winner) {
                setPhase("complete");
                setAnnouncement(move + " versus " + computer + ". " + (winner === "player" ? "You win" : "The computer wins") + " the match.");
            } else {
                setPhase("result");
                setAnnouncement(move + " versus " + computer + ". " + (result === "draw" ? "This round is a draw" : result === "win" ? "You win this round" : "The computer wins this round") + ".");
            }
        }, REVEAL_DELAY);
    };

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.repeat) return;
            if (event.target instanceof HTMLElement && (
                event.target.isContentEditable ||
                event.target.closest("input, textarea, select, button, a, [role=button]")
            )) return;

            const keyboardMoves = { r: "rock", p: "paper", s: "scissors" };
            const move = keyboardMoves[event.key.toLowerCase()];
            if (move) playRound(move);
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [playRound]);
    const startNewMatch = () => {
        window.clearTimeout(revealTimer.current);
        setRoundNumber(0);
        setScore({ player: 0, computer: 0, draws: 0 });
        setPhase("ready");
        setPlayerMove(null);
        setComputerMove(null);
        setRoundResult(null);
        setAnnouncement("New match ready. Choose your first move.");
    };

    const resetSession = () => {
        startNewMatch();
        setHistory([]);
        setRecord({ wins: 0, losses: 0, draws: 0 });
        setWinStreak(0);
        setBestWinStreak(0);
        setAnnouncement("Session cleared. Choose your first move.");
    };

    const moveFor = (id) => MOVES.find((move) => move.id === id);
    const playerMoveInfo = moveFor(playerMove);
    const computerMoveInfo = moveFor(computerMove);
    const isBusy = phase === "thinking";
    const displayedRound = isBusy || phase === "ready" ? roundNumber + 1 : roundNumber;

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiTarget /> MINI PROJECT 19 <span className={styles.heroDot} /> THE DUEL</p>
                        <h1 className={styles.title}>Three moves. <span>One quick showdown.</span></h1>
                        <p className={styles.intro}>Pick rock, paper, or scissors and take on the computer. Play to the target score, then see if you can keep a winning streak alive.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#rps-duel">Enter the arena <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiAward /> Match scoring</span><span><FiActivity /> Win streaks</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>READY FOR ROUND ONE</span><span><i /> ARENA OPEN</span></div><img className={styles.heroImage} src={heroArtwork} alt="Three sculptural symbols for rock, paper, and scissors" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiTarget /></span><span><strong>Choose your move</strong><small>Outplay the computer and take the match</small></span></div></div>
                </header>

                <ReactConcepts
                    summary="React state tracks each move, round result, match score, and session record. A short timeout reveals the computer's random choice, while derived match rules decide when someone reaches the target score."
                    concepts={["Stateful game rounds", "Random choice", "Derived match winner", "Timed conditional UI"]}
                />

                <section className={styles.game} aria-labelledby="duel-title">
                    <div className={styles.gameHeader}>
                        <div className={styles.gameHeading}>
                            <span className={styles.gameIcon} aria-hidden="true"><FiTarget /></span>
                            <div>
                                <p className={styles.cardEyebrow}>THE DUEL</p>
                                <h2 className={styles.gameTitle} id="duel-title">Make your move</h2>
                            </div>
                        </div>
                        <button className={styles.resetButton} type="button" onClick={resetSession} disabled={isBusy}>
                            <FiRefreshCw aria-hidden="true" /><span>Reset session</span>
                        </button>
                    </div>

                    <div className={styles.matchBar}>
                        <div className={styles.matchLength}>
                            <span className={styles.controlLabel}>MATCH LENGTH</span>
                            <div className={styles.lengthOptions} role="group" aria-label="Choose match length">
                                {BEST_OF_OPTIONS.map((count) => (
                                    <button
                                        className={styles.lengthButton + " " + (bestOf === count ? styles.lengthSelected : "")}
                                        key={count}
                                        type="button"
                                        aria-pressed={bestOf === count}
                                        disabled={roundNumber > 0 || isBusy}
                                        onClick={() => setBestOf(count)}
                                    >Best of {count}</button>
                                ))}
                            </div>
                        </div>
                        <div className={styles.scoreboard} aria-label={"Match score. You " + score.player + ", computer " + score.computer + ", draws " + score.draws}>
                            <div className={styles.scoreSide}>
                                <span>YOU</span>
                                <strong>{score.player}</strong>
                            </div>
                            <div className={styles.scoreCenter}>
                                <span>ROUND</span>
                                <strong>{String(displayedRound).padStart(2, "0")}</strong>
                            </div>
                            <div className={styles.scoreSide}>
                                <span>CPU</span>
                                <strong>{score.computer}</strong>
                            </div>
                        </div>
                    </div>

                    <div className={styles.arena} data-phase={phase}>
                        <div className={styles.arenaTopline}>
                            <span><FiActivity aria-hidden="true" /> {phase === "complete" ? "MATCH COMPLETE" : isBusy ? "CHOICES LOCKED IN" : roundNumber ? "ROUND " + String(roundNumber).padStart(2, "0") : "READY TO PLAY"}</span>
                            <span className={styles.targetLabel}><FiAward aria-hidden="true" /> FIRST TO {targetScore}</span>
                        </div>

                        <div className={styles.faceoff} aria-live="polite">
                            <div className={styles.contender}>
                                <span className={styles.contenderLabel}>YOUR MOVE</span>
                                <div className={styles.moveDisplay} data-active={playerMove ? "true" : "false"}>
                                    {playerMoveInfo ? <MoveGlyph move={playerMoveInfo} className={styles.moveGlyph} /> : <span className={styles.moveQuestion} aria-hidden="true">?</span>}
                                </div>
                                <strong>{playerMoveInfo?.label || "You"}</strong>
                            </div>
                            <div className={styles.versus} aria-hidden="true"><span>VS</span><i /></div>
                            <div className={styles.contender}>
                                <span className={styles.contenderLabel}>COMPUTER</span>
                                <div className={styles.moveDisplay} data-active={computerMove ? "true" : "false"}>
                                    {computerMoveInfo ? <MoveGlyph move={computerMoveInfo} className={styles.moveGlyph} /> : isBusy ? <span className={styles.thinkingSpinner} aria-hidden="true" /> : <span className={styles.moveQuestion} aria-hidden="true">?</span>}
                                </div>
                                <strong>{computerMoveInfo?.label || (isBusy ? "Choosing..." : "Waiting")}</strong>
                            </div>
                        </div>

                        <div className={styles.roundMessage} data-result={roundResult || "ready"} role="status" aria-live="polite">
                            <span className={styles.resultMark} aria-hidden="true">{roundResult === "win" ? "+" : roundResult === "loss" ? "-" : roundResult === "draw" ? "=" : <FiZap />}</span>
                            <div>
                                <strong>
                                    {phase === "complete"
                                        ? matchWinner === "player" ? "You take the match!" : "Computer takes the match"
                                        : isBusy ? "The computer is making a move..."
                                            : roundResult === "win" ? "You win this round!"
                                                : roundResult === "loss" ? "Computer wins this round"
                                                    : roundResult === "draw" ? "A draw. Play another round"
                                                        : "Choose rock, paper, or scissors"}
                                </strong>
                                <span>
                                    {phase === "complete"
                                        ? "Final score: " + score.player + " to " + score.computer + "."
                                        : roundResult && playerMoveInfo && computerMoveInfo
                                            ? playerMoveInfo.label + " " + (roundResult === "win" ? "beats" : roundResult === "loss" ? "is beaten by" : "matches") + " " + computerMoveInfo.label + "."
                                            : isBusy ? "Your move is locked in."
                                                : "Rock beats scissors, scissors beat paper, paper beats rock."}
                                </span>
                            </div>
                            {phase === "complete" && <button className={styles.playAgainButton} type="button" onClick={startNewMatch}>New match</button>}
                        </div>

                        <div className={styles.moveChoices} role="group" aria-label="Choose your move">
                            {MOVES.map((move) => (
                                <button
                                    className={styles.moveButton + " " + (playerMove === move.id ? styles.moveButtonSelected : "")}
                                    key={move.id}
                                    type="button"
                                    disabled={isBusy || phase === "complete"}
                                    aria-label={move.label + ", beats " + move.beats + ". Press " + (move.id === "rock" ? "R" : move.id === "paper" ? "P" : "S") + " to choose."}
                                    aria-pressed={playerMove === move.id}
                                    onClick={() => playRound(move.id)}
                                >
                                    <span className={styles.choiceIcon}><MoveGlyph move={move} /></span>
                                    <span className={styles.choiceCopy}><strong>{move.label}</strong><small>Beats {move.beats}</small></span>
                                    <span className={styles.choiceShortcut} aria-hidden="true">{move.id === "rock" ? "R" : move.id === "paper" ? "P" : "S"}</span>
                                </button>
                            ))}
                        </div>
                        <p className={styles.arenaHint}><FiCpu aria-hidden="true" /> {phase === "complete" ? "Start a new match to play again." : roundNumber === 0 ? "Choose a match length, then pick your opening move." : "Pick again for the next round. Keyboard shortcuts: R, P, and S."}</p>
                    </div>
                </section>

                <section className={styles.session} aria-labelledby="session-title">
                    <div className={styles.sessionHeader}>
                        <div><p className={styles.cardEyebrow}>SESSION RECORD</p><h2 className={styles.sessionTitle} id="session-title">Your run so far</h2></div>
                        <span className={styles.liveBadge}><i aria-hidden="true" /> LIVE</span>
                    </div>
                    <div className={styles.sessionStats}>
                        <article className={styles.statCard}><span className={styles.statIcon}><FiAward aria-hidden="true" /></span><span className={styles.statLabel}>ROUND WINS</span><strong>{record.wins}</strong></article>
                        <article className={styles.statCard}><span className={styles.statIcon + " " + styles.lossIcon}><FiActivity aria-hidden="true" /></span><span className={styles.statLabel}>CPU WINS</span><strong>{record.losses}</strong></article>
                        <article className={styles.statCard}><span className={styles.statIcon + " " + styles.drawIcon} aria-hidden="true">=</span><span className={styles.statLabel}>DRAWS</span><strong>{record.draws}</strong></article>
                        <article className={styles.statCard}><span className={styles.statIcon}><FiZap aria-hidden="true" /></span><span className={styles.statLabel}>BEST WIN STREAK</span><strong>{bestWinStreak}</strong></article>
                    </div>
                </section>

                <section className={styles.history} aria-labelledby="history-title">
                    <div className={styles.historyHeader}>
                        <div><p className={styles.cardEyebrow}>ROUND HISTORY</p><h2 className={styles.sessionTitle} id="history-title">Recent plays</h2></div>
                        <span className={styles.historyCount}>{history.length} / {HISTORY_LIMIT}</span>
                    </div>
                    {history.length ? (
                        <ol className={styles.historyList}>
                            {history.map((item) => {
                                const player = moveFor(item.player);
                                const computer = moveFor(item.computer);
                                return (
                                    <li className={styles.historyItem} key={item.id}>
                                        <span className={styles.historyRound}>R{String(item.round).padStart(2, "0")}</span>
                                        <span className={styles.historyMove}><MoveGlyph move={player} /> {player.label}</span>
                                        <span className={styles.historyVs}>vs</span>
                                        <span className={styles.historyMove}><MoveGlyph move={computer} /> {computer.label}</span>
                                        <span className={styles.historyResult} data-result={item.result}>{item.result === "win" ? "Win" : item.result === "loss" ? "Loss" : "Draw"}</span>
                                    </li>
                                );
                            })}
                        </ol>
                    ) : (
                        <div className={styles.historyEmpty}><span className={styles.emptyMoves} aria-hidden="true">{MOVES.map((move) => <MoveGlyph key={move.id} move={move} />)}</span><p>Your rounds will appear here.</p><small>Choose a move to begin the duel.</small></div>
                    )}
                </section>
                <p className={styles.srOnly} role="status" aria-live="polite">{announcement}</p>
            </main>
        </div>
    );
};

export default RockPaperScissors;
