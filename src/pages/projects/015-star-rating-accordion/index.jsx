import { useRef, useState } from "react";
import {
    FiChevronDown,
    FiLayers,
    FiRotateCcw,
    FiStar,
} from "react-icons/fi";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const ratingCategories = [
    {
        id: "accessibility",
        label: "Accessibility",
        description: "How easy is this experience to use with different input methods?",
    },
    {
        id: "clarity",
        label: "Content clarity",
        description: "Are the controls and explanations easy to understand?",
    },
    {
        id: "visuals",
        label: "Visual design",
        description: "How do the layout and visual details feel?",
    },
];

const ratingLabels = ["Not rated", "Poor", "Fair", "Good", "Very good", "Excellent"];
const starValues = [1, 2, 3, 4, 5];

const accordionItems = [
    {
        id: "star-keyboard",
        question: "How do I use the star rating with a keyboard?",
        answer: "Press Tab to focus the selected star, or the first star before you rate. Use the arrow keys to change the rating. Home selects one star and End selects five.",
    },
    {
        id: "accordion-keyboard",
        question: "How do I move between accordion headings?",
        answer: "Use Tab to reach a heading. Enter or Space opens or closes it. Up and Down Arrow move between headings, while Home and End focus the first or last heading.",
    },
    {
        id: "screen-reader",
        question: "What makes these controls accessible?",
        answer: "Each star exposes its rating and selected state. Accordion buttons announce whether their panel is expanded and identify the panel they control.",
    },
    {
        id: "composition",
        question: "How can these widgets be reused?",
        answer: "The star rating receives its label, value, and change handler through props. The accordion receives a list of items, so a parent can compose both widgets with different content.",
    },
];

const createEmptyRatings = () =>
    ratingCategories.reduce((ratings, { id }) => ({ ...ratings, [id]: 0 }), {});

const StarRating = ({ label, value, onChange }) => {
    const starRefs = useRef([]);

    const handleKeyDown = (event, index) => {
        let nextIndex;

        if (event.key === "ArrowRight" || event.key === "ArrowDown") {
            nextIndex = (index + 1) % starValues.length;
        } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
            nextIndex = (index - 1 + starValues.length) % starValues.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = starValues.length - 1;
        }

        if (nextIndex === undefined) return;

        event.preventDefault();
        onChange(starValues[nextIndex]);
        starRefs.current[nextIndex]?.focus();
    };

    return (
        <div className={styles.ratingControl}>
            <div className={styles.stars} role="radiogroup" aria-label={"Rate " + label}>
                {starValues.map((rating, index) => (
                    <button
                        className={styles.starButton}
                        data-active={rating <= value}
                        key={rating}
                        type="button"
                        role="radio"
                        aria-checked={value === rating}
                        aria-label={rating + " of 5 stars, " + ratingLabels[rating]}
                        tabIndex={value === rating || (!value && index === 0) ? 0 : -1}
                        onClick={() => onChange(rating)}
                        onKeyDown={(event) => handleKeyDown(event, index)}
                        ref={(element) => {
                            starRefs.current[index] = element;
                        }}
                    >
                        <FiStar aria-hidden="true" />
                    </button>
                ))}
            </div>
            <span className={styles.ratingLabel} aria-live="polite">
                {ratingLabels[value]}
            </span>
        </div>
    );
};

const Accordion = ({ items }) => {
    const [openItems, setOpenItems] = useState(() => new Set([items[0]?.id]));
    const triggerRefs = useRef([]);

    const toggleItem = (id) => {
        setOpenItems((currentItems) => {
            const nextItems = new Set(currentItems);
            if (nextItems.has(id)) nextItems.delete(id);
            else nextItems.add(id);
            return nextItems;
        });
    };

    const handleTriggerKeyDown = (event, index) => {
        let nextIndex;

        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
            nextIndex = (index + 1) % items.length;
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
            nextIndex = (index - 1 + items.length) % items.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = items.length - 1;
        }

        if (nextIndex === undefined) return;

        event.preventDefault();
        triggerRefs.current[nextIndex]?.focus();
    };

    return (
        <div className={styles.accordionList}>
            {items.map(({ id, question, answer }, index) => {
                const isOpen = openItems.has(id);
                const triggerId = "rating-accordion-trigger-" + id;
                const panelId = "rating-accordion-panel-" + id;

                return (
                    <section className={styles.accordionItem} key={id}>
                        <h3 className={styles.questionHeading}>
                            <button
                                className={styles.accordionTrigger}
                                id={triggerId}
                                type="button"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => toggleItem(id)}
                                onKeyDown={(event) => handleTriggerKeyDown(event, index)}
                                ref={(element) => {
                                    triggerRefs.current[index] = element;
                                }}
                            >
                                <span>{question}</span>
                                <FiChevronDown
                                    className={styles.chevron}
                                    aria-hidden="true"
                                    data-open={isOpen}
                                />
                            </button>
                        </h3>
                        <div
                            className={styles.accordionPanel}
                            id={panelId}
                            role="region"
                            aria-labelledby={triggerId}
                            hidden={!isOpen}
                        >
                            <p>{answer}</p>
                        </div>
                    </section>
                );
            })}
        </div>
    );
};

const StarRatingAccordion = () => {
    const [ratings, setRatings] = useState(createEmptyRatings);
    const completedRatings = Object.values(ratings).filter((rating) => rating > 0);
    const averageRating = completedRatings.length
        ? completedRatings.reduce((total, rating) => total + rating, 0) / completedRatings.length
        : 0;
    const completion = (completedRatings.length / ratingCategories.length) * 100;

    const updateRating = (id, value) => {
        setRatings((currentRatings) => ({ ...currentRatings, [id]: value }));
    };

    const resetRatings = () => setRatings(createEmptyRatings());

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <header className={styles.hero}>
                    <p className={styles.eyebrow}>MINI PROJECT 15</p>
                    <h1 className={styles.title}>Star Rating &amp; Accordion</h1>
                    <p className={styles.intro}>
                        Explore two reusable interface widgets. Rate each part of the experience,
                        then use the accordion to learn their keyboard controls.
                    </p>
                </header>

                <ReactConcepts
                    summary="A parent component composes reusable rating and accordion widgets. Props pass data and event handlers, while state, refs, and ARIA attributes keep each interaction accessible."
                    concepts={["Component composition", "Props and lifted state", "Keyboard navigation"]}
                />

                <div className={styles.workspace}>
                    <section className={styles.ratingCard} aria-labelledby="rating-title">
                        <div className={styles.cardHeader}>
                            <div className={styles.cardHeading}>
                                <span className={styles.cardIcon} aria-hidden="true">
                                    <FiStar />
                                </span>
                                <div>
                                    <p className={styles.cardEyebrow}>REUSABLE WIDGET</p>
                                    <h2 className={styles.cardTitle} id="rating-title">
                                        Rate the experience
                                    </h2>
                                </div>
                            </div>
                            <button
                                className={styles.resetButton}
                                type="button"
                                onClick={resetRatings}
                                disabled={!completedRatings.length}
                            >
                                <FiRotateCcw aria-hidden="true" />
                                <span>Reset</span>
                            </button>
                        </div>

                        <div className={styles.categoryList}>
                            {ratingCategories.map(({ id, label, description }) => (
                                <article className={styles.category} key={id}>
                                    <div className={styles.categoryCopy}>
                                        <h3>{label}</h3>
                                        <p>{description}</p>
                                    </div>
                                    <StarRating
                                        label={label.toLowerCase()}
                                        value={ratings[id]}
                                        onChange={(value) => updateRating(id, value)}
                                    />
                                </article>
                            ))}
                        </div>

                        <p className={styles.keyboardHint}>
                            Star keys: Left or Down lowers the score. Right or Up raises it.
                            Home and End jump to the first or last star.
                        </p>
                    </section>

                    <aside className={styles.summaryCard} aria-labelledby="summary-title">
                        <div className={styles.summaryHeader}>
                            <span className={styles.cardIcon} aria-hidden="true">
                                <FiLayers />
                            </span>
                            <p className={styles.cardEyebrow}>LIVE SUMMARY</p>
                        </div>
                        <h2 className={styles.summaryTitle} id="summary-title">
                            Your average
                        </h2>
                        <div className={styles.average}>
                            <strong>{averageRating ? averageRating.toFixed(1) : "0.0"}</strong>
                            <span>/ 5</span>
                        </div>
                        <p className={styles.summaryCopy} aria-live="polite">
                            {completedRatings.length === 0
                                ? "Your ratings will appear here."
                                : "Based on " + completedRatings.length + " of " +
                                  ratingCategories.length + " categories"}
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
                        <p className={styles.progressCopy}>
                            {completedRatings.length} of {ratingCategories.length} rated
                        </p>
                        <div className={styles.summaryNote}>
                            <FiStar aria-hidden="true" />
                            <p>Choose a star in each category to build your average.</p>
                        </div>
                    </aside>
                </div>

                <section className={styles.accordionCard} aria-labelledby="accordion-title">
                    <div className={styles.accordionHeader}>
                        <span className={styles.cardIcon} aria-hidden="true">
                            <FiLayers />
                        </span>
                        <div>
                            <p className={styles.cardEyebrow}>REUSABLE WIDGET</p>
                            <h2 className={styles.cardTitle} id="accordion-title">
                                Keyboard and accessibility guide
                            </h2>
                        </div>
                        <span className={styles.itemCount}>{accordionItems.length} topics</span>
                    </div>
                    <Accordion items={accordionItems} />
                    <p className={styles.accordionHint}>
                        Accordion keys: use Up and Down Arrow to move between headings.
                        Press Enter or Space to open or close a section.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default StarRatingAccordion;
