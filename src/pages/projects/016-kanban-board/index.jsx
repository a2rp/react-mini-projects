import { useEffect, useMemo, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiAlertTriangle, FiCheckCircle, FiClock, FiColumns, FiPlus, FiRotateCcw, FiTrash2, FiX } from "react-icons/fi";
import heroArtwork from "./images/kanban-flow-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const STORAGE_KEY = "react-mini-projects-kanban-board";
const PRIORITIES = ["Low", "Medium", "High"];
const createInitialColumns = () => [
    { id: "todo", title: "To do", color: "#8b5cf6", tasks: [
        { id: "task-1", title: "Map the onboarding flow", description: "List each step from signup to first success.", priority: "High" },
        { id: "task-2", title: "Write empty state copy", description: "Keep the first-use guidance short and useful.", priority: "Medium" },
        { id: "task-3", title: "Review mobile navigation", description: "Check the menu at narrow screen widths.", priority: "Low" },
    ] },
    { id: "progress", title: "In progress", color: "#3478f6", tasks: [
        { id: "task-4", title: "Build the project dashboard", description: "Finish the summary cards and responsive layout.", priority: "High" },
        { id: "task-5", title: "Polish form validation", description: "Show clear feedback beside each field.", priority: "Medium" },
    ] },
    { id: "done", title: "Done", color: "#159a72", tasks: [
        { id: "task-6", title: "Set up the repository", description: "Create the app scaffold and shared styles.", priority: "Low" },
        { id: "task-7", title: "Choose the board workflow", description: "Agree on the three stages for this board.", priority: "Low" },
    ] },
];

const loadBoard = () => {
    try {
        const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY));
        if (Array.isArray(saved) && saved.length === 3 && saved.every((column) => Array.isArray(column.tasks))) return saved;
    } catch {
        // Start with the sample board when saved data is unavailable.
    }
    return createInitialColumns();
};

const createTaskId = () => window.crypto?.randomUUID?.() || `task-${Date.now()}-${Math.random().toString(36).slice(2)}`;
const getDraggedTask = (event) => {
    try { return JSON.parse(event.dataTransfer.getData("text/plain")); }
    catch { return null; }
};

const DeleteTaskDialog = ({ task, onClose, onConfirm }) => {
    const dialogRef = useRef(null);
    const cancelButtonRef = useRef(null);

    useEffect(() => {
        const previouslyFocused = document.activeElement;
        cancelButtonRef.current?.focus();
        return () => previouslyFocused?.focus?.();
    }, []);

    const handleKeyDown = (event) => {
        if (event.key === "Escape") {
            event.preventDefault();
            onClose();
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

    return (
        <div className={styles.deleteOverlay}>
            <button className={styles.deleteBackdrop} type="button" tabIndex={-1} aria-label="Close delete confirmation" onClick={onClose} />
            <section
                ref={dialogRef}
                className={styles.deleteDialog}
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="delete-dialog-title"
                aria-describedby="delete-dialog-description"
                onKeyDown={handleKeyDown}
            >
                <div className={styles.deleteDialogCard}>
                    <div className={styles.deleteDialogTop}>
                        <span className={styles.deleteDialogIcon} aria-hidden="true"><FiAlertTriangle /></span>
                        <button className={styles.deleteDialogClose} type="button" aria-label="Close delete confirmation" onClick={onClose}><FiX aria-hidden="true" /></button>
                    </div>
                    <p className={styles.cardEyebrow}>REMOVE TASK</p>
                    <h2 className={styles.deleteDialogTitle} id="delete-dialog-title">Delete this task?</h2>
                    <p className={styles.deleteDialogDescription} id="delete-dialog-description">
                        <strong>{task.title}</strong> will be removed from this board. This action cannot be undone.
                    </p>
                    <div className={styles.deleteDialogActions}>
                        <button ref={cancelButtonRef} className={styles.secondaryButton} type="button" onClick={onClose}>Keep task</button>
                        <button className={styles.deleteConfirmButton} type="button" onClick={() => { onConfirm(task); onClose(); }}>
                            <FiTrash2 aria-hidden="true" /><span>Delete task</span>
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
};
const KanbanBoard = () => {
    const [columns, setColumns] = useState(loadBoard);
    const [formOpen, setFormOpen] = useState(false);
    const [draft, setDraft] = useState({ title: "", description: "", priority: "Medium", columnId: "todo" });
    const [draggedId, setDraggedId] = useState(null);
    const [dragOverId, setDragOverId] = useState(null);
    const [announcement, setAnnouncement] = useState("");
    const [deleteCandidate, setDeleteCandidate] = useState(null);

    useEffect(() => {
        try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(columns)); }
        catch { /* Keep the board usable when browser storage is unavailable. */ }
    }, [columns]);

    const totalTasks = useMemo(() => columns.reduce((count, column) => count + column.tasks.length, 0), [columns]);
    const completedTasks = columns.find((column) => column.id === "done")?.tasks.length ?? 0;

    const moveTask = (taskId, sourceId, destinationId, targetId, after = false) => {
        setColumns((current) => {
            const source = current.find((column) => column.id === sourceId);
            const task = source?.tasks.find((item) => item.id === taskId);
            if (!task) return current;
            const next = current.map((column) => column.id === sourceId
                ? { ...column, tasks: column.tasks.filter((item) => item.id !== taskId) }
                : column);
            const destination = next.find((column) => column.id === destinationId);
            if (!destination) return current;
            const tasks = [...destination.tasks];
            const targetIndex = targetId ? tasks.findIndex((item) => item.id === targetId) : -1;
            tasks.splice(targetIndex < 0 ? tasks.length : targetIndex + Number(after), 0, task);
            return next.map((column) => column.id === destinationId ? { ...column, tasks } : column);
        });
    };

    const startDrag = (event, task, columnId) => {
        event.dataTransfer.effectAllowed = "move";
        event.dataTransfer.setData("text/plain", JSON.stringify({ taskId: task.id, sourceId: columnId }));
        setDraggedId(task.id);
    };

    const dropTask = (event, destinationId, targetId) => {
        event.preventDefault();
        event.stopPropagation();
        const payload = getDraggedTask(event);
        if (payload && payload.taskId !== targetId) {
            let after = false;
            if (targetId) {
                const bounds = event.currentTarget.getBoundingClientRect();
                after = event.clientY > bounds.top + bounds.height / 2;
            }
            moveTask(payload.taskId, payload.sourceId, destinationId, targetId, after);
            const task = columns.find((column) => column.id === payload.sourceId)?.tasks.find((item) => item.id === payload.taskId);
            const targetColumn = columns.find((column) => column.id === destinationId);
            if (task && targetColumn) setAnnouncement(`${task.title} moved to ${targetColumn.title}.`);
        }
        setDraggedId(null);
        setDragOverId(null);
    };

    const addTask = (event) => {
        event.preventDefault();
        const title = draft.title.trim();
        if (!title) return;
        const task = { id: createTaskId(), title, description: draft.description.trim(), priority: draft.priority };
        setColumns((current) => current.map((column) => column.id === draft.columnId
            ? { ...column, tasks: [...column.tasks, task] }
            : column));
        setAnnouncement(`${title} added to ${columns.find((column) => column.id === draft.columnId)?.title}.`);
        setDraft({ title: "", description: "", priority: "Medium", columnId: "todo" });
        setFormOpen(false);
    };

    const deleteTask = (taskId, title) => {
        setColumns((current) => current.map((column) => ({
            ...column,
            tasks: column.tasks.filter((task) => task.id !== taskId),
        })));
        setAnnouncement(`${title} removed from the board.`);
    };

    const resetBoard = () => {
        setColumns(createInitialColumns());
        setAnnouncement("The sample board has been restored.");
    };

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiColumns /> MINI PROJECT 16 <span className={styles.heroDot} /> WORK IN MOTION</p>
                        <h1 className={styles.title}>A clear path from <span>idea to done.</span></h1>
                        <p className={styles.intro}>Give every task a place to land. Organize your work across three stages and move cards with drag and drop or simple controls.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#kanban-board">Open the board <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiColumns /> Three work stages</span><span><FiClock /> Keep momentum visible</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>YOUR WORKFLOW</span><span><i /> BOARD READY</span></div><img className={styles.heroImage} src={heroArtwork} alt="Three organized task lanes with colorful task cards" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiCheckCircle /></span><span><strong>Progress at a glance</strong><small>Move tasks forward, one card at a time</small></span></div></div>
                </header>

                <ReactConcepts
                    summary="Columns contain arrays of task objects, so each move creates new nested state instead of mutating the board. Native drag events handle drop targets, and localStorage keeps your board on this device."
                    concepts={["Nested state", "Immutable updates", "HTML drag events", "localStorage"]}
                />

                <section className={styles.boardSection} aria-labelledby="board-title">
                    <div className={styles.boardHeader}>
                        <div><p className={styles.cardEyebrow}>TEAM WORKSPACE</p><h2 className={styles.boardTitle} id="board-title">Sprint board</h2></div>
                        <div className={styles.boardActions}>
                            <button className={styles.secondaryButton} type="button" onClick={resetBoard}><FiRotateCcw aria-hidden="true" /><span>Reset board</span></button>
                            <button className={styles.primaryButton} type="button" aria-expanded={formOpen} aria-controls="new-task-form" onClick={() => setFormOpen((open) => !open)}>
                                {formOpen ? <FiX aria-hidden="true" /> : <FiPlus aria-hidden="true" />}<span>{formOpen ? "Close form" : "Add task"}</span>
                            </button>
                        </div>
                    </div>

                    <div className={styles.stats} aria-label="Board summary">
                        <div><span>Total tasks</span><strong>{totalTasks}</strong></div>
                        <div><span>Active</span><strong>{totalTasks - completedTasks}</strong></div>
                        <div><span>Completed</span><strong>{completedTasks}</strong></div>
                    </div>

                    {formOpen && <form className={styles.taskForm} id="new-task-form" onSubmit={addTask}>
                        <div className={styles.formHeading}><div><p className={styles.cardEyebrow}>NEW CARD</p><h3>Add a task to the board</h3></div><button className={styles.formClose} type="button" aria-label="Close task form" onClick={() => setFormOpen(false)}><FiX aria-hidden="true" /></button></div>
                        <label className={styles.field}><span>Task title</span><input autoFocus maxLength={90} required value={draft.title} placeholder="For example, review the new landing page" onChange={(event) => setDraft((current) => ({ ...current, title: event.target.value }))} /></label>
                        <label className={styles.field}><span>Description <small>Optional</small></span><textarea rows="2" maxLength={180} value={draft.description} placeholder="Add a little context for the team" onChange={(event) => setDraft((current) => ({ ...current, description: event.target.value }))} /></label>
                        <div className={styles.formRow}>
                            <label className={styles.field}><span>Priority</span><select value={draft.priority} onChange={(event) => setDraft((current) => ({ ...current, priority: event.target.value }))}>{PRIORITIES.map((priority) => <option key={priority}>{priority}</option>)}</select></label>
                            <label className={styles.field}><span>Column</span><select value={draft.columnId} onChange={(event) => setDraft((current) => ({ ...current, columnId: event.target.value }))}>{columns.map((column) => <option key={column.id} value={column.id}>{column.title}</option>)}</select></label>
                        </div>
                        <div className={styles.formActions}><button className={styles.secondaryButton} type="button" onClick={() => setFormOpen(false)}>Cancel</button><button className={styles.primaryButton} type="submit"><FiPlus aria-hidden="true" /><span>Add task</span></button></div>
                    </form>}

                    <div className={styles.board}>
                        {columns.map((column, columnIndex) => <section
                            className={styles.column + (dragOverId === column.id ? ` ${styles.columnDragOver}` : "")}
                            key={column.id}
                            aria-labelledby={`column-title-${column.id}`}
                            style={{ "--column-color": column.color }}
                            onDragOver={(event) => { event.preventDefault(); event.dataTransfer.dropEffect = "move"; setDragOverId(column.id); }}
                            onDragLeave={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDragOverId(null); }}
                            onDrop={(event) => dropTask(event, column.id, null)}
                        >
                            <header className={styles.columnHeader}>
                                <div className={styles.columnTitleWrap}><span className={styles.columnDot} aria-hidden="true" /><h3 id={`column-title-${column.id}`}>{column.title}</h3><span className={styles.taskCount} aria-label={`${column.tasks.length} tasks`}>{column.tasks.length}</span></div>
                                <button className={styles.columnAdd} type="button" aria-label={`Add a task to ${column.title}`} onClick={() => { setDraft((current) => ({ ...current, columnId: column.id })); setFormOpen(true); }}><FiPlus aria-hidden="true" /></button>
                            </header>
                            <div className={styles.taskList}>
                                {column.tasks.map((task) => <article
                                    className={styles.taskCard}
                                    key={task.id}
                                    draggable
                                    data-dragging={draggedId === task.id}
                                    onDragStart={(event) => startDrag(event, task, column.id)}
                                    onDragEnd={() => { setDraggedId(null); setDragOverId(null); }}
                                    onDragOver={(event) => { event.preventDefault(); event.stopPropagation(); event.dataTransfer.dropEffect = "move"; setDragOverId(column.id); }}
                                    onDrop={(event) => dropTask(event, column.id, task.id)}
                                >
                                    <div className={styles.taskTopline}><span className={styles.dragHint}><FiColumns aria-hidden="true" /> Drag to move</span><span className={styles.priority} data-priority={task.priority.toLowerCase()}>{task.priority}</span></div>
                                    <h4>{task.title}</h4>
                                    {task.description && <p className={styles.taskDescription}>{task.description}</p>}
                                    <div className={styles.taskFooter}>
                                        <div className={styles.taskActions} aria-label={`Actions for ${task.title}`}>
                                            <button type="button" title="Move to previous column" aria-label={`Move ${task.title} to the previous column`} disabled={columnIndex === 0} onClick={() => { const target = columns[columnIndex - 1]; if (target) { moveTask(task.id, column.id, target.id); setAnnouncement(`${task.title} moved to ${target.title}.`); } }}><FiArrowLeft aria-hidden="true" /></button>
                                            <button type="button" title="Move to next column" aria-label={`Move ${task.title} to the next column`} disabled={columnIndex === columns.length - 1} onClick={() => { const target = columns[columnIndex + 1]; if (target) { moveTask(task.id, column.id, target.id); setAnnouncement(`${task.title} moved to ${target.title}.`); } }}><FiArrowRight aria-hidden="true" /></button>
                                            <button type="button" className={styles.deleteButton} title="Delete task" aria-label={`Delete ${task.title}`} onClick={() => setDeleteCandidate(task)}><FiTrash2 aria-hidden="true" /></button>
                                        </div>
                                        <span className={styles.taskStatus}>{column.id === "done" ? <FiCheckCircle aria-hidden="true" /> : <FiClock aria-hidden="true" />}<span>{column.title}</span></span>
                                    </div>
                                </article>)}
                                {column.tasks.length === 0 && <div className={styles.emptyColumn}><span aria-hidden="true"><FiPlus /></span><p>Drop a task here</p></div>}
                            </div>
                        </section>)}
                    </div>
                    <p className={styles.boardHint}>Drop a card onto another column to move it. Drop above or below a card to reorder. Use the arrow controls as a keyboard-friendly alternative.</p>
                    <p className={styles.srOnly} role="status" aria-live="polite">{announcement}</p>
                </section>
            </main>
            {deleteCandidate && (
                <DeleteTaskDialog
                    task={deleteCandidate}
                    onClose={() => setDeleteCandidate(null)}
                    onConfirm={(task) => deleteTask(task.id, task.title)}
                />
            )}
        </div>
    );
};

export default KanbanBoard;