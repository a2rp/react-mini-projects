import { useRef, useState } from "react";
import { FiArrowRight, FiCheckCircle, FiHeart, FiRotateCcw, FiStar } from "react-icons/fi";
import styles from "./styles.module.css";
import heroArtwork from "./images/star-ratings-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";

const ratingCategories = [
    {
        id: "visual",
        label: "Visual design",
        description: "How does the layout and visual style feel?",
    },
    {
        id: "usability",
        label: "Ease of use",
        description: "How easy is it to find your way around?",
    },
    {
        id: "performance",
        label: "Performance",
        description: "How smooth and responsive does it feel?",
    },
];

const ratingLabels = ["", "Needs work", "Fair", "Good", "Great", "Excellent"];
const starValues = [1, 2, 3, 4, 5];

const createEmptyRatings = () =>
    ratingCategories.reduce((ratings, { id }) => ({ ...ratings, [id]: 0 }), {});

const StarRatings = () => {
    const [ratings, setRatings] = useState(createEmptyRatings);
    const [hoveredRatings, setHoveredRatings] = useState({});
    const ratingRefs = useRef({});

    const completedRatings = Object.values(ratings).filter((rating) => rating > 0);
    const average = completedRatings.length
        ? completedRatings.reduce((total, rating) => total + rating, 0) / completedRatings.length
        : 0;
    const completion = (completedRatings.length / ratingCategories.length) * 100;

    const setCategoryRating = (categoryId, value) => {
        setRatings((currentRatings) => ({ ...currentRatings, [categoryId]: value }));
        setHoveredRatings((currentRatings) => ({ ...currentRatings, [categoryId]: 0 }));
    };

    const handleRatingKeyDown = (event, categoryId, currentValue) => {
        let nextValue;

        if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            nextValue = Math.min(currentValue + 1, 5);
        } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            nextValue = Math.max(currentValue - 1, 1);
        } else if (event.key === "Home") {
            nextValue = 1;
        } else if (event.key === "End") {
            nextValue = 5;
        }

        if (!nextValue) return;

        event.preventDefault();
        setCategoryRating(categoryId, nextValue);
        ratingRefs.current[categoryId]?.[nextValue - 1]?.focus();
    };

    const resetRatings = () => {
        setRatings(createEmptyRatings());
        setHoveredRatings({});
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiStar aria-hidden="true" /> MINI PROJECT 03 <span className={styles.heroDot} /> SHARE YOUR EXPERIENCE</p>
                        <h1 className={styles.title}>A little feedback goes <span>a long way.</span></h1>
                        <p className={styles.intro}>Rate the details that shape an experience. Explore an accessible five star control and watch every review update the overall picture.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#rating-card-title"><span>Leave a rating</span><FiArrowRight aria-hidden="true" /></a>
                        <div className={styles.heroProof} aria-label="Rating features">
                            <span><FiStar aria-hidden="true" /> Five point scale</span>
                            <span><FiCheckCircle aria-hidden="true" /> Live average</span>
                            <span><FiHeart aria-hidden="true" /> Accessible input</span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.heroVisualTop}><span><FiStar aria-hidden="true" /> COMMUNITY FEEDBACK</span><span><i /> OPEN</span></div>
                        <img className={styles.heroImage} src={heroArtwork} alt="Sculpted golden five point star with smaller rating stars" />
                        <div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiCheckCircle aria-hidden="true" /></span><span><strong>Every voice counts</strong><small>Small ratings make a clear picture</small></span></div>
                    </div>
                </header>
                <ReactConcepts
                    summary="React state stores ratings and hover previews. Derived values update the average and progress, while refs move keyboard focus between rating buttons."
                    concepts={["State and event handlers", "Derived values", "Refs and keyboard focus"]}
                />

                <div className={styles.workspace}>
                    <section className={styles.ratingCard} aria-labelledby="rating-card-title">
                        <div className={styles.cardHeader}>
                            <div>
                                <p className={styles.cardEyebrow}>YOUR REVIEW</p>
                                <h2 className={styles.cardTitle} id="rating-card-title">
                                    Rate the experience
                                </h2>
                            </div>
                            <button
                                className={styles.resetButton}
                                type="button"
                                onClick={resetRatings}
                                disabled={completedRatings.length === 0}
                            >
                                <FiRotateCcw aria-hidden="true" />
                                <span>Reset</span>
                            </button>
                        </div>

                        <div className={styles.categoryList}>
                            {ratingCategories.map(({ id, label, description }) => {
                                const selectedRating = ratings[id];
                                const previewRating = hoveredRatings[id] || selectedRating;

                                return (
                                    <article className={styles.categoryCard} key={id}>
                                        <div className={styles.categoryCopy}>
                                            <h3>{label}</h3>
                                            <p>{description}</p>
                                        </div>
                                        <div className={styles.ratingControl}>
                                            <div
                                                className={styles.stars}
                                                role="radiogroup"
                                                aria-label={"Rate " + label.toLowerCase()}
                                                onMouseLeave={() =>
                                                    setHoveredRatings((current) => ({ ...current, [id]: 0 }))
                                                }
                                            >
                                                {starValues.map((value) => {
                                                    const isActive = value <= previewRating;

                                                    return (
                                                        <button
                                                            className={styles.starButton}
                                                            data-active={isActive}
                                                            key={value}
                                                            type="button"
                                                            role="radio"
                                                            aria-checked={selectedRating === value}
                                                            aria-label={
                                                                value + (value === 1 ? " star" : " stars") +
                                                                ": " + ratingLabels[value]
                                                            }
                                                            tabIndex={
                                                                selectedRating === value ||
                                                                (selectedRating === 0 && value === 1)
                                                                    ? 0
                                                                    : -1
                                                            }
                                                            onMouseEnter={() =>
                                                                setHoveredRatings((current) => ({
                                                                    ...current,
                                                                    [id]: value,
                                                                }))
                                                            }
                                                            onFocus={() =>
                                                                setHoveredRatings((current) => ({
                                                                    ...current,
                                                                    [id]: value,
                                                                }))
                                                            }
                                                            onBlur={() =>
                                                                setHoveredRatings((current) => ({
                                                                    ...current,
                                                                    [id]: 0,
                                                                }))
                                                            }
                                                            onClick={() => setCategoryRating(id, value)}
                                                            onKeyDown={(event) =>
                                                                handleRatingKeyDown(event, id, value)
                                                            }
                                                            ref={(element) => {
                                                                if (!ratingRefs.current[id]) {
                                                                    ratingRefs.current[id] = [];
                                                                }
                                                                ratingRefs.current[id][value - 1] = element;
                                                            }}
                                                        >
                                                            <FiStar aria-hidden="true" />
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                            <span className={styles.ratingLabel} aria-live="polite">
                                                {previewRating
                                                    ? ratingLabels[previewRating]
                                                    : "Select a rating"}
                                            </span>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>

                        <p className={styles.keyboardHint}>
                            Keyboard: use arrow keys to change a rating, or Home and End to jump to the first or last star.
                        </p>
                    </section>

                    <aside className={styles.summaryCard} aria-labelledby="summary-title">
                        <div className={styles.summaryTop}>
                            <span className={styles.summaryIcon} aria-hidden="true">
                                <FiStar />
                            </span>
                            <span className={styles.cardEyebrow}>LIVE SUMMARY</span>
                        </div>

                        <h2 className={styles.summaryTitle} id="summary-title">
                            Your average
                        </h2>
                        <div className={styles.averageLine}>
                            <strong>{average ? average.toFixed(1) : "0.0"}</strong>
                            <span> / 5</span>
                        </div>
                        <p className={styles.summaryCaption}>
                            {completedRatings.length === 0
                                ? "Your average will appear here."
                                : "Based on " + completedRatings.length +
                                  (completedRatings.length === 1 ? " rating" : " ratings")}
                        </p>

                        <div
                            className={styles.progressTrack}
                            role="progressbar"
                            aria-label="Rating categories completed"
                            aria-valuemin="0"
                            aria-valuemax={ratingCategories.length}
                            aria-valuenow={completedRatings.length}
                        >
                            <span style={{ width: completion + "%" }} />
                        </div>
                        <p className={styles.progressLabel}>
                            {completedRatings.length} of {ratingCategories.length} categories rated
                        </p>

                        <div className={styles.scale}>
                            <p className={styles.scaleTitle}>Rating guide</p>
                            <ul>
                                {ratingLabels.slice(1).map((label, index) => (
                                    <li key={label}>
                                        <span>{index + 1}</span>
                                        <span>{label}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </aside>
                </div>

                <p className={styles.privacyNote} role="status">
                    Ratings stay in this page and are not sent anywhere.
                </p>
            </div>
        </div>
    );
};

export default StarRatings;
