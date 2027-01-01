import { useRef, useState } from "react";
import {
    FiActivity,
    FiAlignLeft,
    FiArrowRight,
    FiCheckCircle,
    FiColumns,
    FiGrid,
    FiHelpCircle,
    FiSettings,
} from "react-icons/fi";
import styles from "./styles.module.css";
import heroArtwork from "./images/custom-tabs-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";

const tabs = [
    {
        id: "overview",
        label: "Overview",
        icon: FiGrid,
        eyebrow: "WORKSPACE SUMMARY",
        title: "Your workspace at a glance",
        description: "A clear snapshot of the work you have in progress and what needs attention next.",
        items: [
            { value: "12", title: "Projects", description: "Across your workspace" },
            { value: "04", title: "In progress", description: "Moving forward this week" },
            { value: "08", title: "Completed", description: "Finished this month" },
        ],
    },
    {
        id: "activity",
        label: "Activity",
        icon: FiActivity,
        eyebrow: "RECENT UPDATES",
        title: "Latest workspace activity",
        description: "A short timeline keeps recent changes easy to find without leaving the current view.",
        items: [
            { value: "Today", title: "New project created", description: "A fresh idea was added to the project list." },
            { value: "Yesterday", title: "Task marked complete", description: "The final review is ready to share." },
            { value: "Monday", title: "Workspace updated", description: "Project details were refreshed." },
        ],
    },
    {
        id: "preferences",
        label: "Preferences",
        icon: FiSettings,
        eyebrow: "YOUR SETUP",
        title: "Preferences that fit your workflow",
        description: "Group related settings together so people can find and adjust them quickly.",
        items: [
            { value: "On", title: "Email updates", description: "Receive a short weekly summary." },
            { value: "On", title: "Keyboard shortcuts", description: "Move through the workspace faster." },
            { value: "Dark", title: "Appearance", description: "Use the saved site theme." },
        ],
    },
    {
        id: "help",
        label: "Help",
        icon: FiHelpCircle,
        eyebrow: "QUICK HELP",
        title: "A little guidance when you need it",
        description: "Keep useful instructions close to the feature they explain.",
        items: [
            { value: "01", title: "Choose a tab", description: "Select a heading to show its content." },
            { value: "02", title: "Use your keyboard", description: "Arrow keys move between tabs." },
            { value: "03", title: "Keep content focused", description: "Each panel should answer one clear need." },
        ],
    },
];

const CustomTabs = () => {
    const [activeTab, setActiveTab] = useState(tabs[0].id);
    const [orientation, setOrientation] = useState("horizontal");
    const tabRefs = useRef([]);

    const handleTabKeyDown = (event, currentIndex) => {
        let nextIndex = currentIndex;

        if (orientation === "horizontal" && event.key === "ArrowRight") {
            nextIndex = (currentIndex + 1) % tabs.length;
        } else if (orientation === "horizontal" && event.key === "ArrowLeft") {
            nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else if (orientation === "vertical" && event.key === "ArrowDown") {
            nextIndex = (currentIndex + 1) % tabs.length;
        } else if (orientation === "vertical" && event.key === "ArrowUp") {
            nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = tabs.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        setActiveTab(tabs[nextIndex].id);
        tabRefs.current[nextIndex]?.focus();
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiColumns aria-hidden="true" /> MINI PROJECT 04 <span className={styles.heroDot} /> FLEXIBLE WORKSPACE</p>
                        <h1 className={styles.title}>Keep every view <span>within reach.</span></h1>
                        <p className={styles.intro}>Move between related views without losing your place. Switch the tab orientation, explore workspace panels, and use the arrow keys to navigate.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#tabs-demo-title"><span>Explore the tabs</span><FiArrowRight aria-hidden="true" /></a>
                        <div className={styles.heroProof} aria-label="Tab features">
                            <span><FiGrid aria-hidden="true" /> Focused views</span>
                            <span><FiColumns aria-hidden="true" /> Two layouts</span>
                            <span><FiCheckCircle aria-hidden="true" /> Keyboard ready</span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.heroVisualTop}><span><FiGrid aria-hidden="true" /> WORKSPACE OVERVIEW</span><span><i /> 4 VIEWS</span></div>
                        <img className={styles.heroImage} src={heroArtwork} alt="Layered workspace panels with tabs, charts and a small calendar grid" />
                        <div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiCheckCircle aria-hidden="true" /></span><span><strong>Everything in its place</strong><small>Switch views without losing context</small></span></div>
                    </div>
                </header>
                <ReactConcepts
                    summary="React state controls the active tab and orientation. Data-driven panels update from the selected tab, and refs support keyboard navigation."
                    concepts={["State-driven UI", "Data-driven rendering", "Refs and keyboard navigation"]}
                />

                <div className={styles.workspace}>
                    <section className={styles.demoCard} aria-labelledby="tabs-demo-title">
                        <div className={styles.cardHeader}>
                            <div>
                                <p className={styles.cardEyebrow}>INTERACTIVE DEMO</p>
                                <h2 className={styles.cardTitle} id="tabs-demo-title">
                                    Workspace dashboard
                                </h2>
                            </div>
                            <div className={styles.orientationControls} role="group" aria-label="Tab orientation">
                                <button
                                    className={styles.orientationButton}
                                    type="button"
                                    aria-pressed={orientation === "horizontal"}
                                    onClick={() => setOrientation("horizontal")}
                                >
                                    <FiColumns aria-hidden="true" />
                                    <span>Horizontal</span>
                                </button>
                                <button
                                    className={styles.orientationButton}
                                    type="button"
                                    aria-pressed={orientation === "vertical"}
                                    onClick={() => setOrientation("vertical")}
                                >
                                    <FiAlignLeft aria-hidden="true" />
                                    <span>Vertical</span>
                                </button>
                            </div>
                        </div>

                        <div className={styles.demoLayout} data-orientation={orientation}>
                            <div
                                className={styles.tabList}
                                role="tablist"
                                aria-label="Workspace sections"
                                aria-orientation={orientation}
                            >
                                {tabs.map(({ id, label, icon: Icon }, index) => {
                                    const isActive = activeTab === id;

                                    return (
                                        <button
                                            className={styles.tab}
                                            data-active={isActive}
                                            id={"tab-" + id}
                                            key={id}
                                            type="button"
                                            role="tab"
                                            aria-selected={isActive}
                                            aria-controls={"panel-" + id}
                                            tabIndex={isActive ? 0 : -1}
                                            onClick={() => setActiveTab(id)}
                                            onKeyDown={(event) => handleTabKeyDown(event, index)}
                                            ref={(element) => {
                                                tabRefs.current[index] = element;
                                            }}
                                        >
                                            <Icon aria-hidden="true" />
                                            <span>{label}</span>
                                            <FiArrowRight className={styles.tabArrow} aria-hidden="true" />
                                        </button>
                                    );
                                })}
                            </div>

                            <div className={styles.panelStack}>
                                {tabs.map(({ id, label, icon: Icon, eyebrow, title, description, items }) => (
                                    <section
                                        className={styles.tabPanel}
                                        id={"panel-" + id}
                                        key={id}
                                        role="tabpanel"
                                        aria-labelledby={"tab-" + id}
                                        tabIndex={0}
                                        hidden={activeTab !== id}
                                    >
                                        <div className={styles.panelHeading}>
                                            <span className={styles.panelIcon} aria-hidden="true">
                                                <Icon />
                                            </span>
                                            <div>
                                                <p className={styles.panelEyebrow}>{eyebrow}</p>
                                                <h3 className={styles.panelTitle}>{title}</h3>
                                            </div>
                                        </div>
                                        <p className={styles.panelDescription}>{description}</p>

                                        <div className={styles.panelItems}>
                                            {items.map(({ value, title: itemTitle, description: itemDescription }) => (
                                                <article className={styles.panelItem} key={itemTitle}>
                                                    <span className={styles.itemValue}>{value}</span>
                                                    <div>
                                                        <h4>{itemTitle}</h4>
                                                        <p>{itemDescription}</p>
                                                    </div>
                                                    <FiCheckCircle aria-hidden="true" />
                                                </article>
                                            ))}
                                        </div>
                                    </section>
                                ))}
                            </div>
                        </div>
                    </section>

                    <aside className={styles.guideCard} aria-labelledby="keyboard-guide-title">
                        <span className={styles.guideIcon} aria-hidden="true">
                            <FiActivity />
                        </span>
                        <p className={styles.cardEyebrow}>KEYBOARD GUIDE</p>
                        <h2 className={styles.guideTitle} id="keyboard-guide-title">
                            Move through tabs
                        </h2>
                        <p className={styles.guideDescription}>
                            The tab list follows the selected orientation and keeps only the active tab in the Tab order.
                        </p>
                        <ul className={styles.keyList}>
                            <li>
                                <kbd>{orientation === "horizontal" ? "â†" : "â†‘"}</kbd>
                                <kbd>{orientation === "horizontal" ? "â†’" : "â†“"}</kbd>
                                <span>Move between tabs</span>
                            </li>
                            <li>
                                <kbd>Home</kbd>
                                <span>Go to the first tab</span>
                            </li>
                            <li>
                                <kbd>End</kbd>
                                <span>Go to the last tab</span>
                            </li>
                            <li>
                                <kbd>Tab</kbd>
                                <span>Move into the selected panel</span>
                            </li>
                        </ul>
                    </aside>
                </div>
            </div>
        </div>
    );
};

export default CustomTabs;
