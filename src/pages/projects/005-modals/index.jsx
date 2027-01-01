import { useEffect, useRef, useState } from "react";
import {
    FiAlertTriangle,
    FiArrowUpRight,
    FiCheck,
    FiInfo,
    FiMessageSquare,
    FiSend,
    FiX,
} from "react-icons/fi";
import styles from "./styles.module.css";
import heroArtwork from "./images/modal-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";

const modalTypes = [
    {
        id: "info",
        label: "Information modal",
        description: "Share a short message or a useful detail.",
        icon: FiInfo,
    },
    {
        id: "confirm",
        label: "Confirmation modal",
        description: "Ask for a clear choice before continuing.",
        icon: FiAlertTriangle,
    },
    {
        id: "form",
        label: "Form modal",
        description: "Collect a small piece of information in context.",
        icon: FiMessageSquare,
    },
];

const modalContent = {
    info: {
        eyebrow: "QUICK TIP",
        title: "Keep the next step clear",
        description:
            "A modal works best for a short, focused task. Keep the message concise and make the available action easy to understand.",
    },
    confirm: {
        eyebrow: "CONFIRM ACTION",
        title: "Discard your changes?",
        description:
            "Your unsaved changes will be removed. This action cannot be undone.",
    },
    form: {
        eyebrow: "SHARE PROJECT",
        title: "Send this project",
        description: "Enter an email address to prepare a project link.",
    },
};

const ModalDialog = ({ type, onClose, onConfirm }) => {
    const dialogRef = useRef(null);
    const content = modalContent[type];

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return undefined;

        dialog.showModal();

        return () => {
            if (dialog.open) dialog.close();
        };
    }, []);

    const closeFromBackdrop = (event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
    };

    const submitEmail = (event) => {
        event.preventDefault();
        const email = new FormData(event.currentTarget).get("email");
        onConfirm("Project link prepared for " + email + ".");
    };

    return (
        <dialog
            ref={dialogRef}
            className={styles.dialog}
            aria-labelledby="modal-title"
            aria-describedby="modal-description"
            onClick={closeFromBackdrop}
            onClose={onClose}
        >
            <div className={styles.dialogCard}>
                <div className={styles.dialogTop}>
                    <span className={styles.modalIcon}>
                        {type === "confirm" ? <FiAlertTriangle aria-hidden="true" /> : <FiInfo aria-hidden="true" />}
                    </span>
                    <button
                        className={styles.iconButton}
                        type="button"
                        aria-label="Close modal"
                        onClick={() => dialogRef.current?.close()}
                    >
                        <FiX aria-hidden="true" />
                    </button>
                </div>

                <p className={styles.dialogEyebrow}>{content.eyebrow}</p>
                <h2 className={styles.dialogTitle} id="modal-title">{content.title}</h2>
                <p className={styles.dialogDescription} id="modal-description">{content.description}</p>

                {type === "form" && (
                    <form className={styles.emailForm} onSubmit={submitEmail}>
                        <label htmlFor="share-email">Email address</label>
                        <input
                            id="share-email"
                            name="email"
                            type="email"
                            placeholder="name@example.com"
                            autoComplete="email"
                            required
                        />
                        <div className={styles.dialogActions}>
                            <button
                                className={styles.secondaryButton}
                                type="button"
                                onClick={() => dialogRef.current?.close()}
                            >
                                Cancel
                            </button>
                            <button className={styles.primaryButton} type="submit">
                                <FiSend aria-hidden="true" />
                                Send link
                            </button>
                        </div>
                    </form>
                )}

                {type !== "form" && (
                    <div className={styles.dialogActions}>
                        {type === "confirm" ? (
                            <>
                                <button
                                    className={styles.secondaryButton}
                                    type="button"
                                    onClick={() => dialogRef.current?.close()}
                                >
                                    Keep editing
                                </button>
                                <button
                                    className={styles.dangerButton}
                                    type="button"
                                    onClick={() => onConfirm("Changes discarded.")}
                                >
                                    Discard changes
                                </button>
                            </>
                        ) : (
                            <button
                                className={styles.primaryButton}
                                type="button"
                                onClick={() => dialogRef.current?.close()}
                            >
                                Got it
                                <FiArrowUpRight aria-hidden="true" />
                            </button>
                        )}
                    </div>
                )}
            </div>
        </dialog>
    );
};

const Modals = () => {
    const [activeModal, setActiveModal] = useState(null);
    const [statusMessage, setStatusMessage] = useState("");

    const openModal = (type) => {
        setStatusMessage("");
        setActiveModal(type);
    };

    const handleConfirm = (message) => {
        setStatusMessage(message);
        setActiveModal(null);
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiMessageSquare aria-hidden="true" /> MINI PROJECT 05 <span className={styles.heroDot} /> FOCUSED DIALOGS</p>
                        <h1 className={styles.title}>Bring the next step <span>into focus.</span></h1>
                        <p className={styles.intro}>Use a dialog for a clear decision, a quick explanation, or a small form. Try three patterns built with the browser's native modal layer.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#modal-demo-title"><span>Explore modal patterns</span><FiArrowUpRight aria-hidden="true" /></a>
                        <div className={styles.heroProof} aria-label="Modal features">
                            <span><FiCheck aria-hidden="true" /> Clear actions</span>
                            <span><FiInfo aria-hidden="true" /> Three patterns</span>
                            <span><FiX aria-hidden="true" /> Native close behavior</span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.heroVisualTop}><span><FiMessageSquare aria-hidden="true" /> DIALOG PREVIEW</span><span><i /> READY</span></div>
                        <img className={styles.heroImage} src={heroArtwork} alt="Layered dialog panels with a blue confirmation check" />
                        <div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiCheck aria-hidden="true" /></span><span><strong>One clear decision</strong><small>Keep the task in context</small></span></div>
                    </div>
                </header>
                <ReactConcepts
                    summary="React state selects the active dialog. Effects connect the component to the native dialog lifecycle, and event handlers manage form submission and close actions."
                    concepts={["Component state", "Effects and cleanup", "Form and dialog events"]}
                />

                <div className={styles.workspace}>
                    <section className={styles.demoCard} aria-labelledby="modal-demo-title">
                        <div className={styles.cardHeader}>
                            <div>
                                <p className={styles.cardEyebrow}>INTERACTIVE DEMO</p>
                                <h2 className={styles.cardTitle} id="modal-demo-title">Choose a modal pattern</h2>
                            </div>
                            <span className={styles.nativeBadge}>
                                <FiCheck aria-hidden="true" />
                                Native dialog
                            </span>
                        </div>

                        <div className={styles.modalChoices}>
                            {modalTypes.map(({ id, label, description, icon: Icon }, index) => (
                                <article className={styles.choice} key={id}>
                                    <span className={styles.choiceNumber}>
                                        {String(index + 1).padStart(2, "0")}
                                    </span>
                                    <span className={styles.choiceIcon}>
                                        <Icon aria-hidden="true" />
                                    </span>
                                    <div className={styles.choiceCopy}>
                                        <h3>{label}</h3>
                                        <p>{description}</p>
                                    </div>
                                    <button
                                        className={styles.openButton}
                                        type="button"
                                        onClick={() => openModal(id)}
                                        aria-label={"Open " + label}
                                    >
                                        Open
                                        <FiArrowUpRight aria-hidden="true" />
                                    </button>
                                </article>
                            ))}
                        </div>

                        <div className={styles.demoFooter}>
                            <span className={styles.statusDot} aria-hidden="true" />
                            <p aria-live="polite">
                                {statusMessage || "Choose an example to open its modal."}
                            </p>
                        </div>
                    </section>

                    <aside className={styles.guideCard} aria-labelledby="modal-guide-title">
                        <span className={styles.guideIcon} aria-hidden="true">
                            <FiMessageSquare />
                        </span>
                        <p className={styles.cardEyebrow}>DIALOG CHECKLIST</p>
                        <h2 className={styles.guideTitle} id="modal-guide-title">
                            Keep dialogs useful
                        </h2>
                        <p className={styles.guideDescription}>
                            A modal should keep attention on one task and make the way out easy to find.
                        </p>
                        <ul className={styles.checkList}>
                            <li><FiCheck aria-hidden="true" /><span>Close with the button or Escape key</span></li>
                            <li><FiCheck aria-hidden="true" /><span>Click outside the panel to dismiss</span></li>
                            <li><FiCheck aria-hidden="true" /><span>Keep a clear title and action labels</span></li>
                            <li><FiCheck aria-hidden="true" /><span>Return focus after the dialog closes</span></li>
                        </ul>
                    </aside>
                </div>
            </div>

            {activeModal && (
                <ModalDialog
                    key={activeModal}
                    type={activeModal}
                    onClose={() => setActiveModal(null)}
                    onConfirm={handleConfirm}
                />
            )}
        </div>
    );
};

export default Modals;
