import { useState } from "react";
import { FiArrowRight, FiEdit3, FiEye, FiFileText, FiRefreshCw, FiTrash2, FiZap } from "react-icons/fi";
import heroArtwork from "./images/markdown-preview-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const FENCE = String.fromCharCode(96).repeat(3);
const TICK = String.fromCharCode(96);
const SAMPLE = [
    "# Live Markdown Previewer", "",
    "Write Markdown on the left and see the formatted result update as you type.", "",
    "## A little formatting", "",
    "Use **bold text**, *italic text*, or " + TICK + "inline code" + TICK + " in a sentence.", "",
    "### A short checklist", "",
    "- [x] Edit Markdown in real time",
    "- [ ] Preview headings, lists, links, and code",
    "> Good writing is easier to shape when you can see the result.", "",
    FENCE + "js", "const preview = \"updates as you type\";", "console.log(preview);", FENCE, "",
    "[Markdown Guide](https://www.markdownguide.org/)",
].join("\n");

const inlinePattern = /(!?)\[([^\]]+)\]\(([^)\s]+)\)|(\x60)([^\x60]+)\x60|\*\*(.+?)\*\*|\*(.+?)\*/g;
const listPattern = /^\s{0,3}([-+*]|\d+[.)])\s+(.*)$/;
const fencePattern = /^\s{0,3}(\x60{3,}|~{3,})(.*)$/;

const safeHref = (value) => {
    const href = value.trim();
    if (!href || /^(javascript|data|vbscript):/i.test(href)) return null;
    if (/^[a-z][a-z\d+.-]*:/i.test(href) && !/^(https?:|mailto:|tel:)/i.test(href)) return null;
    return href;
};

const renderInline = (text) => {
    const nodes = [];
    let cursor = 0;
    let match;
    inlinePattern.lastIndex = 0;
    while ((match = inlinePattern.exec(text)) !== null) {
        if (match.index > cursor) nodes.push(text.slice(cursor, match.index));
        if (match[2]) {
            const href = safeHref(match[3]);
            if (!href) nodes.push(match[2]);
            else if (match[1] === "!") nodes.push(<img className={styles.markdownImage} src={href} alt={match[2]} key={match.index} />);
            else {
                const external = /^https?:/i.test(href);
                nodes.push(<a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} key={match.index}>{match[2]}</a>);
            }
        } else if (match[4]) nodes.push(<code key={match.index}>{match[5]}</code>);
        else if (match[6]) nodes.push(<strong key={match.index}>{match[6]}</strong>);
        else nodes.push(<em key={match.index}>{match[7]}</em>);
        cursor = inlinePattern.lastIndex;
    }
    if (cursor < text.length) nodes.push(text.slice(cursor));
    return nodes;
};

const renderMarkdown = (source) => {
    const lines = source.replace(/\r\n?/g, "\n").split("\n");
    const result = [];
    let index = 0;
    while (index < lines.length) {
        const line = lines[index];
        if (!line.trim()) { index += 1; continue; }

        const fence = line.match(fencePattern);
        if (fence) {
            const marker = fence[1];
            const code = [];
            index += 1;
            const close = new RegExp("^\\s{0,3}" + marker[0] + "{" + marker.length + ",}\\s*$");
            while (index < lines.length && !close.test(lines[index])) code.push(lines[index++]);
            if (index < lines.length) index += 1;
            result.push(<pre key={"code-" + index}><code>{code.join("\n")}</code></pre>);
            continue;
        }

        const heading = line.match(/^\s{0,3}(#{1,6})\s+(.+)$/);
        if (heading) {
            const Tag = "h" + heading[1].length;
            result.push(<Tag key={"heading-" + index}>{renderInline(heading[2].replace(/\s+#+\s*$/, ""))}</Tag>);
            index += 1;
            continue;
        }

        if (/^\s{0,3}(?:(?:\*\s*){3,}|(?:-\s*){3,}|(?:_\s*){3,})$/.test(line)) {
            result.push(<hr key={"rule-" + index} />);
            index += 1;
            continue;
        }

        if (/^\s{0,3}>/.test(line)) {
            const quote = [];
            while (index < lines.length && /^\s{0,3}>/.test(lines[index])) quote.push(lines[index++].replace(/^\s{0,3}>\s?/, ""));
            result.push(<blockquote key={"quote-" + index}>{renderInline(quote.join(" "))}</blockquote>);
            continue;
        }

        const first = line.match(listPattern);
        if (first) {
            const ordered = /^\d/.test(first[1]);
            const List = ordered ? "ol" : "ul";
            const items = [];
            while (index < lines.length) {
                const item = lines[index].match(listPattern);
                if (!item || /^\d/.test(item[1]) !== ordered) break;
                const task = item[2].match(/^\[([ xX])\]\s+(.*)$/);
                items.push(<li className={task ? styles.taskItem : undefined} key={"item-" + index}>
                    {task && <input type="checkbox" checked={task[1].toLowerCase() === "x"} disabled aria-label="Task" />}
                    {renderInline(task ? task[2] : item[2])}
                </li>);
                index += 1;
            }
            result.push(<List key={"list-" + index}>{items}</List>);
            continue;
        }

        const paragraph = [line];
        index += 1;
        while (index < lines.length && lines[index].trim() && !fencePattern.test(lines[index]) &&
            !/^\s{0,3}(?:(?:[-*_]\s*){3,})$/.test(lines[index]) &&
            !/^\s{0,3}(#{1,6}\s+|>|([-+*]|\d+[.)])\s+)/.test(lines[index])) paragraph.push(lines[index++]);
        result.push(<p key={"paragraph-" + index}>{paragraph.map((part, partIndex) =>
            <span key={partIndex}>{partIndex > 0 && <br />}{renderInline(part)}</span>)}</p>);
    }
    return result;
};

const LiveMarkdownPreviewer = () => {
    const [markdown, setMarkdown] = useState(SAMPLE);
    const words = markdown.trim() ? markdown.trim().split(/\s+/).length : 0;
    return <div className={styles.page}>
        <main className={styles.container}>
            <header className={styles.hero}>
                <div className={styles.heroCopy}>
                    <p className={styles.eyebrow}><FiEdit3 /> MINI PROJECT 11 <span className={styles.heroDot} /> LIVE MARKDOWN</p>
                    <h1 className={styles.title}>Write in Markdown. <span>See it take shape.</span></h1>
                    <p className={styles.intro}>A calm workspace to draft, format, and preview your ideas in real time. Your words stay in focus while the finished page comes together beside them.</p>
                    <a className={`${styles.heroAction} projectHeroButton`} href="#workspace">Open the editor <FiArrowRight /></a>
                    <div className={styles.heroProof}><span><FiZap /> Instant preview</span><span><FiEye /> Clear side-by-side view</span></div>
                </div>
                <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>LIVE DOCUMENT</span><span><i /> PREVIEW READY</span></div><img className={styles.heroImage} src={heroArtwork} alt="An open book transforming Markdown notes into a polished page" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiEye /></span><span><strong>Words, beautifully rendered</strong><small>Markdown made visible</small></span></div></div>
            </header>
            <ReactConcepts
                summary="A controlled textarea keeps the Markdown source in React state. Each edit re-renders the preview, while derived word and character counts stay in sync."
                concepts={["Controlled inputs", "Declarative rendering", "Derived values"]}
            />
            <section className={styles.workspace} id="workspace" aria-label="Markdown editor and preview">
                <header className={styles.workspaceHeader}>
                    <div className={styles.headingGroup}>
                        <span className={styles.icon}><FiFileText /></span>
                        <div><p className={styles.cardEyebrow}>WRITE AND PREVIEW</p><h2 className={styles.cardTitle}>Markdown workspace</h2></div>
                    </div>
                    <div className={styles.actions}>
                        <button className={styles.actionButton} type="button" onClick={() => setMarkdown("")} disabled={!markdown}><FiTrash2 /> Clear</button>
                        <button className={styles.actionButton} type="button" onClick={() => setMarkdown(SAMPLE)} disabled={markdown === SAMPLE}><FiRefreshCw /> Load sample</button>
                    </div>
                </header>
                <div className={styles.editorGrid}>
                    <section className={styles.pane} aria-labelledby="editor-title">
                        <div className={styles.paneHeader}><div><p className={styles.paneEyebrow}>MARKDOWN SOURCE</p><h3 id="editor-title">Editor</h3></div><span className={styles.badge}>.md</span></div>
                        <label className={styles.visuallyHidden} htmlFor="markdown-editor">Markdown source</label>
                        <textarea className={styles.editor} id="markdown-editor" value={markdown} onChange={(event) => setMarkdown(event.target.value)} placeholder="Start writing Markdown..." spellCheck="false" autoCapitalize="off" autoCorrect="off" />
                        <div className={styles.paneFooter}><span>{words} words</span><span>{markdown.length} characters</span></div>
                    </section>
                    <section className={styles.pane} aria-labelledby="preview-title">
                        <div className={styles.paneHeader}><div><p className={styles.paneEyebrow}>RENDERED OUTPUT</p><h3 id="preview-title">Preview</h3></div><span className={styles.live}><FiEye /> Live</span></div>
                        <div className={styles.preview}>{markdown.trim() ? renderMarkdown(markdown) : <div className={styles.empty}><FiFileText /><p>Your formatted Markdown will appear here.</p></div>}</div>
                        <div className={styles.paneFooter}><span>Updates as you type</span><span>HTML preview</span></div>
                    </section>
                </div>
            </section>
            <section className={styles.syntax} aria-labelledby="syntax-title">
                <div className={styles.headingGroup}><span className={styles.icon}><FiEye /></span><div><p className={styles.cardEyebrow}>QUICK REFERENCE</p><h2 className={styles.cardTitle} id="syntax-title">Markdown basics</h2></div></div>
                <dl className={styles.syntaxGrid}>
                    <div><dt># Heading</dt><dd>Section title</dd></div><div><dt>**bold**</dt><dd>Strong emphasis</dd></div>
                    <div><dt>- Item</dt><dd>Bulleted list</dd></div><div><dt>Inline code</dt><dd>Code in a sentence</dd></div>
                    <div><dt>[label](url)</dt><dd>Clickable link</dd></div><div><dt>Fenced code</dt><dd>Multi-line code</dd></div>
                </dl>
            </section>
        </main>
    </div>;
};

export default LiveMarkdownPreviewer;
