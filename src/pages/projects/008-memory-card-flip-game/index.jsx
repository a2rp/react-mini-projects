import { useEffect, useState } from "react";
import { FiArrowRight, FiClock, FiCopy, FiRefreshCw, FiTarget } from "react-icons/fi";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";
import heroArtwork from "./images/memory-game-hero.webp";

const symbols = ["ðŸ‹", "ðŸ‡", "ðŸ‰", "ðŸ“", "ðŸŠ", "ðŸ’", "ðŸ¥", "ðŸ"];

const createDeck = () => {
    const deck = symbols.flatMap((symbol, pairId) => [
        { id: `${pairId}-first`, pairId, symbol },
        { id: `${pairId}-second`, pairId, symbol },
    ]);

    for (let index = deck.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [deck[index], deck[randomIndex]] = [deck[randomIndex], deck[index]];
    }

    return deck;
};

const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
    const remainingSeconds = (seconds % 60).toString().padStart(2, "0");
    return `${minutes}:${remainingSeconds}`;
};

const MemoryCardFlipGame = () => {
    const [cards, setCards] = useState(createDeck);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matchedPairs, setMatchedPairs] = useState([]);
    const [moves, setMoves] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [isResolving, setIsResolving] = useState(false);

    const isWon = matchedPairs.length === symbols.length;
    const hasStarted = moves > 0 || flippedCards.length > 0;

    useEffect(() => {
        if (!hasStarted || isWon) return undefined;

        const timerId = window.setInterval(() => {
            setSeconds((currentSeconds) => currentSeconds + 1);
        }, 1000);

        return () => window.clearInterval(timerId);
    }, [hasStarted, isWon]);

    useEffect(() => {
        if (flippedCards.length !== 2) return undefined;

        const [firstId, secondId] = flippedCards;
        const firstCard = cards.find(({ id }) => id === firstId);
        const secondCard = cards.find(({ id }) => id === secondId);
        const isMatch = firstCard?.pairId === secondCard?.pairId;

        setIsResolving(true);
        const timeoutId = window.setTimeout(() => {
            if (isMatch) {
                setMatchedPairs((currentPairs) => [...currentPairs, firstCard.pairId]);
            }
            setFlippedCards([]);
            setIsResolving(false);
        }, isMatch ? 350 : 850);

        return () => window.clearTimeout(timeoutId);
    }, [cards, flippedCards]);

    const startNewGame = () => {
        setCards(createDeck());
        setFlippedCards([]);
        setMatchedPairs([]);
        setMoves(0);
        setSeconds(0);
        setIsResolving(false);
    };

    const flipCard = (card) => {
        const isAlreadyVisible = flippedCards.includes(card.id);
        const isAlreadyMatched = matchedPairs.includes(card.pairId);

        if (isResolving || isAlreadyVisible || isAlreadyMatched || flippedCards.length === 2) {
            return;
        }

        if (flippedCards.length === 1) setMoves((currentMoves) => currentMoves + 1);
        setFlippedCards((currentCards) => [...currentCards, card.id]);
    };

    const statusMessage = isWon
        ? `You found every pair in ${moves} moves. Nice memory!`
        : isResolving
            ? "Checking those cards..."
            : `Find all ${symbols.length} pairs. Flip two cards at a time.`;

    return (
        <div className={styles.page}>
            <main className={styles.container}>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiCopy aria-hidden="true" /> MINI PROJECT 08 <span className={styles.heroDot} /> PLAY A MATCHING ROUND</p>
                        <h1 className={styles.title}>Flip, focus, <span>find the pair.</span></h1>
                        <p className={styles.intro}>Turn over two cards at a time and remember what you see. Find every pair, keep your move count low, and try to beat your time.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#game-title"><span>Start matching</span><FiArrowRight aria-hidden="true" /></a>
                        <div className={styles.heroProof} aria-label="Game features">
                            <span><FiTarget aria-hidden="true" /> Eight pairs</span>
                            <span><FiClock aria-hidden="true" /> Live timer</span>
                            <span><FiRefreshCw aria-hidden="true" /> Fresh shuffle</span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.heroVisualTop}><span><FiCopy aria-hidden="true" /> MEMORY DECK</span><span><i /> READY TO PLAY</span></div>
                        <img className={styles.heroImage} src={heroArtwork} alt="Four playful matching cards with two symbols revealed and a glowing match connection" />
                        <div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiTarget aria-hidden="true" /></span><span><strong>Remember what you reveal</strong><small>Every pair is a new clue</small></span></div>
                    </div>
                </header>

                <ReactConcepts
                    summary="React state tracks flipped and matched cards, moves, and time. A Fisher-Yates shuffle creates a fresh deck, while an effect briefly holds each pair on screen before resolving it."
                    concepts={["State-driven interactions", "Array shuffling", "Effects and timers"]}
                />

                <div className={styles.gameLayout}>
                    <section className={styles.gameCard} aria-labelledby="game-title">
                        <header className={styles.gameHeader}>
                            <div>
                                <p className={styles.cardEyebrow}>MATCH THE PAIRS</p>
                                <h2 className={styles.cardTitle} id="game-title">The memory deck</h2>
                            </div>
                            <button className={styles.resetButton} type="button" onClick={startNewGame}>
                                <FiRefreshCw aria-hidden="true" />
                                <span>New game</span>
                            </button>
                        </header>

                        <div className={styles.stats} aria-label="Game statistics">
                            <div className={styles.stat}>
                                <span className={styles.statLabel}>Moves</span>
                                <span className={styles.statValue}>{moves}</span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statLabel}>Matched</span>
                                <span className={styles.statValue}>{matchedPairs.length}<span className={styles.statTotal}> / {symbols.length}</span></span>
                            </div>
                            <div className={styles.stat}>
                                <span className={styles.statLabel}>Time</span>
                                <span className={styles.statValue}>{formatTime(seconds)}</span>
                            </div>
                        </div>

                        <p className={styles.status} role="status" aria-live="polite">{statusMessage}</p>

                        <div className={styles.board} role="group" aria-label="Memory cards">
                            {cards.map((card, index) => {
                                const isMatched = matchedPairs.includes(card.pairId);
                                const isRevealed = flippedCards.includes(card.id) || isMatched;
                                const cardClassName = [
                                    styles.card,
                                    isRevealed ? styles.isRevealed : "",
                                    isMatched ? styles.isMatched : "",
                                ].filter(Boolean).join(" ");

                                return (
                                    <button
                                        className={cardClassName}
                                        type="button"
                                        key={card.id}
                                        onClick={() => flipCard(card)}
                                        aria-label={`Card ${index + 1}, ${isMatched ? `matched ${card.symbol}` : isRevealed ? card.symbol : "face down"}`}
                                        aria-pressed={isRevealed}
                                    >
                                        <span className={styles.cardInner}>
                                            <span className={styles.cardBack} aria-hidden="true">âœ¦</span>
                                            <span className={styles.cardFace} aria-hidden="true">{card.symbol}</span>
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </section>

                    <aside className={styles.guideCard} aria-labelledby="guide-title">
                        <span className={styles.guideIcon} aria-hidden="true"><FiCopy /></span>
                        <p className={styles.cardEyebrow}>HOW TO PLAY</p>
                        <h2 className={styles.cardTitle} id="guide-title">Find every pair</h2>
                        <ol className={styles.steps}>
                            <li>Choose any two cards to reveal them.</li>
                            <li>Matching cards stay face up.</li>
                            <li>Remember each symbol and match all eight pairs.</li>
                        </ol>
                        <p className={styles.guideNote}>
                            A move is counted each time you reveal a pair of cards. Start a new game to reshuffle the deck.
                        </p>
                    </aside>
                </div>
            </main>
        </div>
    );
};

export default MemoryCardFlipGame;