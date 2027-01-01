import { useState } from "react";
import { FiArrowRight, FiCheck, FiChevronDown, FiCommand, FiLayers, FiMinus, FiMousePointer, FiPlus } from "react-icons/fi";
import styles from "./styles.module.css";
import heroArtwork from "./images/accordion-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";

const accordionItems = [
    {
        id: "what-is-an-accordion",
        question: "What is an accordion component?",
        answer: "An accordion is a list of headings that reveal or hide their related content when selected. It helps organize information into sections so people can scan the topics and open only what they need.",
        category: "BASICS",
    },
    {
        id: "single-or-multiple",
        question: "What is the difference between single and multiple open modes?",
        answer: "In single-open mode, opening a section closes the one that was already open. Multiple-open mode lets people keep several sections expanded at the same time, which is useful when they need to compare answers.",
        category: "BEHAVIOR",
    },
    {
        id: "keyboard-access",
        question: "How can I use this accordion with a keyboard?",
        answer: "Each heading is a real button, so Tab moves between headings and Enter or Space toggles the focused section. The expanded state is announced to assistive technology, and each button points to its matching answer panel.",
        category: "ACCESSIBILITY",
    },
    {
        id: "when-to-use",
        question: "When should I use an accordion?",
        answer: "Use one when content is related, secondary, and easier to browse in short sections. Keep important details visible when people need to compare them often or when hiding them could make a task harder to understand.",
        category: "DESIGN",
    },
    {
        id: "content-tips",
        question: "What makes accordion content easy to read?",
        answer: "Use short, specific headings that make sense on their own. Keep each answer focused on that heading, and avoid putting essential instructions behind a collapsed section when everyone needs to see them.",
        category: "DESIGN",
    },
];

const Accordions = () => {
    const [allowMultiple, setAllowMultiple] = useState(false);
    const [openItems, setOpenItems] = useState(() => new Set([accordionItems[0].id]));

    const toggleItem = (itemId) => {
        setOpenItems((currentItems) => {
            const nextItems = new Set(currentItems);

            if (nextItems.has(itemId)) {
                nextItems.delete(itemId);
            } else {
                if (!allowMultiple) nextItems.clear();
                nextItems.add(itemId);
            }

            return nextItems;
        });
    };

    const changeMode = (nextAllowMultiple) => {
        setAllowMultiple(nextAllowMultiple);
        if (!nextAllowMultiple) {
            setOpenItems((currentItems) => {
                const openedItems = Array.from(currentItems);
                const mostRecentOpenItem = openedItems[openedItems.length - 1];
                return mostRecentOpenItem ? new Set([mostRecentOpenItem]) : currentItems;
            });
        }
    };

    const expandAll = () => {
        if (allowMultiple) setOpenItems(new Set(accordionItems.map(({ id }) => id)));
    };

    const collapseAll = () => setOpenItems(new Set());

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiLayers aria-hidden="true" /> MINI PROJECT 02 <span className={styles.heroDot} /> INTERACTIVE PATTERNS</p>
                        <h1 className={styles.title}>Make room for <span>the answer.</span></h1>
                        <p className={styles.intro}>Keep related information tidy with a flexible accordion. Choose how sections open, explore the controls, and try the keyboard friendly experience.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#accordion-demo-title"><span>Explore the accordion</span><FiArrowRight aria-hidden="true" /></a>
                        <div className={styles.heroProof} aria-label="Accordion features">
                            <span><FiCheck aria-hidden="true" /> One or many open</span>
                            <span><FiCommand aria-hidden="true" /> Keyboard ready</span>
                            <span><FiMousePointer aria-hidden="true" /> Clear controls</span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.heroVisualTop}><span><FiLayers aria-hidden="true" /> CONTENT, IN ORDER</span><span><i /> READY</span></div>
                        <img className={styles.heroImage} src={heroArtwork} alt="Layered accordion panels with one section expanded and a glowing pointer" />
                        <div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiCheck aria-hidden="true" /></span><span><strong>Open what matters</strong><small>Keep the rest neatly tucked away</small></span></div>
                    </div>
                </header>
                <ReactConcepts
                    summary="React state tracks which sections are open. Mapping renders each question from data, and conditional attributes keep the expanded state in sync with the interface."
                    concepts={["State with Set", "Data-driven rendering", "Conditional attributes"]}
                />

                <section className={styles.demoCard} aria-labelledby="accordion-demo-title">
                    <div className={styles.demoHeader}>
                        <div className={styles.demoHeading}>
                            <span className={styles.cardIcon} aria-hidden="true">
                                <FiLayers />
                            </span>
                            <div>
                                <p className={styles.cardEyebrow}>INTERACTIVE DEMO</p>
                                <h2 className={styles.cardTitle} id="accordion-demo-title">
                                    Frequently asked questions
                                </h2>
                            </div>
                        </div>
                        <span className={styles.itemCount}>{accordionItems.length} sections</span>
                    </div>

                    <div className={styles.toolbar}>
                        <fieldset className={styles.modeFieldset}>
                            <legend className={styles.controlLabel}>Open behavior</legend>
                            <label className={styles.modeOption}>
                                <input
                                    type="radio"
                                    name="accordion-mode"
                                    checked={!allowMultiple}
                                    onChange={() => changeMode(false)}
                                />
                                <span>One at a time</span>
                            </label>
                            <label className={styles.modeOption}>
                                <input
                                    type="radio"
                                    name="accordion-mode"
                                    checked={allowMultiple}
                                    onChange={() => changeMode(true)}
                                />
                                <span>Allow multiple</span>
                            </label>
                        </fieldset>

                        <div className={styles.actions}>
                            <button
                                className={styles.textButton}
                                type="button"
                                onClick={expandAll}
                                disabled={!allowMultiple}
                            >
                                <FiPlus aria-hidden="true" />
                                <span>Expand all</span>
                            </button>
                            <button className={styles.textButton} type="button" onClick={collapseAll}>
                                <FiMinus aria-hidden="true" />
                                <span>Collapse all</span>
                            </button>
                        </div>
                    </div>

                    <div className={styles.accordionList}>
                        {accordionItems.map(({ id, question, answer, category }, index) => {
                            const isOpen = openItems.has(id);
                            const triggerId = "accordion-trigger-" + id;
                            const panelId = "accordion-panel-" + id;

                            return (
                                <article className={styles.accordionItem} key={id}>
                                    <h3 className={styles.itemHeading}>
                                        <button
                                            className={styles.trigger}
                                            id={triggerId}
                                            type="button"
                                            aria-expanded={isOpen}
                                            aria-controls={panelId}
                                            onClick={() => toggleItem(id)}
                                        >
                                            <span className={styles.itemNumber}>
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <span className={styles.questionCopy}>
                                                <span className={styles.category}>{category}</span>
                                                <span className={styles.question}>{question}</span>
                                            </span>
                                            <span className={styles.chevron} aria-hidden="true">
                                                <FiChevronDown />
                                            </span>
                                        </button>
                                    </h3>
                                    <div
                                        className={styles.panel}
                                        id={panelId}
                                        role="region"
                                        aria-labelledby={triggerId}
                                        aria-hidden={!isOpen}
                                        data-open={isOpen}
                                    >
                                        <div className={styles.panelInner}>
                                            <p>{answer}</p>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    <p className={styles.keyboardHint}>
                        Tip: use Tab to focus a question, then press Enter or Space to toggle it.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default Accordions;
