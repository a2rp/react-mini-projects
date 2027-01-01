import { useEffect, useMemo, useRef, useState } from "react";
import { FiArrowRight, FiClock, FiDownload, FiFileText, FiMusic, FiPause, FiPlay, FiPlus, FiRepeat, FiSearch, FiSkipBack, FiSkipForward, FiTrash2, FiUpload, FiX } from "react-icons/fi";
import heroArtwork from "./images/wavenote-studio-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const WIDTH = 1200;
const HEIGHT = 160;
const formatTime = (value) => {
    const total = Math.max(0, Math.floor(Number(value) || 0));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = String(total % 60).padStart(2, "0");
    return hours ? String(hours).padStart(2, "0") + ":" + String(minutes).padStart(2, "0") + ":" + seconds : String(minutes).padStart(2, "0") + ":" + seconds;
};
const getPeaks = (samples) => {
    const bucketSize = Math.max(1, Math.ceil(samples.length / 360));
    const values = [];
    for (let bucket = 0; bucket < 360; bucket += 1) {
        const start = bucket * bucketSize;
        if (start >= samples.length) break;
        let peak = 0;
        for (let i = start; i < Math.min(samples.length, start + bucketSize); i += 1) peak = Math.max(peak, Math.abs(samples[i]));
        values.push(peak);
    }
    return values;
};

const WaveNote = () => {
    const [url, setUrl] = useState("");
    const [fileName, setFileName] = useState("");
    const [fileSize, setFileSize] = useState(0);
    const [duration, setDuration] = useState(0);
    const [time, setTime] = useState(0);
    const [peaks, setPeaks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [markers, setMarkers] = useState([]);
    const [draft, setDraft] = useState("");
    const [search, setSearch] = useState("");
    const [loopStart, setLoopStart] = useState(null);
    const [loopEnd, setLoopEnd] = useState(null);
    const [loopOn, setLoopOn] = useState(false);
    const [message, setMessage] = useState("");
    const audioRef = useRef(null);
    const inputRef = useRef(null);
    const urlRef = useRef("");
    const requestRef = useRef(0);
    const validLoop = loopStart !== null && loopEnd !== null && loopEnd > loopStart;
    const shownMarkers = useMemo(() => {
        const query = search.trim().toLowerCase();
        return [...markers].sort((a, b) => a.time - b.time)
            .filter((item) => !query || (item.note + " " + formatTime(item.time)).toLowerCase().includes(query));
    }, [markers, search]);

    useEffect(() => () => {
        requestRef.current += 1;
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    }, []);

    const loadFile = async (file) => {
        if (!file) return;
        if (file.type && !file.type.startsWith("audio/")) {
            setMessage("Choose an audio file to start an annotation session.");
            return;
        }
        if (file.size > 100 * 1024 * 1024) {
            setMessage("Choose a file smaller than 100 MB so its waveform can be built in your browser.");
            return;
        }
        const requestId = requestRef.current + 1;
        requestRef.current = requestId;
        audioRef.current?.pause();
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        const nextUrl = URL.createObjectURL(file);
        urlRef.current = nextUrl;
        setUrl(nextUrl);
        setFileName(file.name);
        setFileSize(file.size);
        setDuration(0);
        setTime(0);
        setPeaks([]);
        setPlaying(false);
        setMarkers([]);
        setDraft("");
        setSearch("");
        setLoopStart(null);
        setLoopEnd(null);
        setLoopOn(false);
        setMessage("");
        setLoading(true);
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
            setLoading(false);
            setMessage("This browser cannot draw a waveform. Audio playback may still be available.");
            return;
        }
        const context = new AudioContextClass();
        try {
            const buffer = await context.decodeAudioData(await file.arrayBuffer());
            if (requestRef.current === requestId) {
                setDuration(buffer.duration);
                setPeaks(getPeaks(buffer.getChannelData(0)));
            }
        } catch {
            if (requestRef.current === requestId) setMessage("This browser could not draw that waveform. Try another audio format.");
        } finally {
            if (context.state !== "closed") await context.close();
            if (requestRef.current === requestId) setLoading(false);
        }
    };

    const clearAudio = () => {
        requestRef.current += 1;
        audioRef.current?.pause();
        if (urlRef.current) URL.revokeObjectURL(urlRef.current);
        urlRef.current = "";
        setUrl("");
        setFileName("");
        setFileSize(0);
        setDuration(0);
        setTime(0);
        setPeaks([]);
        setMarkers([]);
        setDraft("");
        setSearch("");
        setLoopStart(null);
        setLoopEnd(null);
        setLoopOn(false);
        setPlaying(false);
        setLoading(false);
        setMessage("");
    };

    const seek = (nextTime) => {
        if (!audioRef.current || !duration) return;
        const value = Math.min(duration, Math.max(0, nextTime));
        audioRef.current.currentTime = value;
        setTime(value);
    };

    const togglePlayback = async () => {
        if (!audioRef.current || !url) return;
        if (audioRef.current.paused) {
            try {
                await audioRef.current.play();
                setMessage("");
            } catch {
                setMessage("Playback could not start. Try another audio file.");
            }
        } else audioRef.current.pause();
    };

    const addMarker = (event) => {
        event.preventDefault();
        const note = draft.trim();
        if (!note || !url) return;
        const id = window.crypto?.randomUUID?.() || Date.now() + "-" + Math.random().toString(36).slice(2);
        setMarkers((items) => [...items, { id, time, note }]);
        setDraft("");
        setMessage("Note added at " + formatTime(time) + ".");
    };

    const exportNotes = (format) => {
        const sorted = [...markers].sort((a, b) => a.time - b.time);
        if (!sorted.length) return;
        let content;
        let mime;
        if (format === "json") {
            content = JSON.stringify({
                app: "WaveNote",
                audioFile: fileName,
                durationSeconds: Number(duration.toFixed(3)),
                loop: { startSeconds: loopStart, endSeconds: loopEnd },
                annotations: sorted.map((item) => ({
                    timeSeconds: Number(item.time.toFixed(3)),
                    time: formatTime(item.time),
                    note: item.note,
                })),
            }, null, 2);
            mime = "application/json";
        } else {
            const cell = (value) => {
                const text = String(value);
                const safeText = /^[\t\r ]*[=+\-@]/u.test(text) ? "'" + text : text;
                return "\"" + safeText.replace(/"/gu, "\"\"") + "\"";
            };
            const rows = [
                ["time_seconds", "time", "note"],
                ...sorted.map((item) => [item.time.toFixed(3), formatTime(item.time), item.note]),
            ];
            content = rows.map((row) => row.map(cell).join(",")).join("\r\n");
            mime = "text/csv;charset=utf-8";
        }
        const downloadUrl = URL.createObjectURL(new Blob([content], { type: mime }));
        const link = document.createElement("a");
        link.href = downloadUrl;
        link.download = "wavenote-annotations." + format;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
        setMessage("Annotations exported as " + format.toUpperCase() + ".");
    };

    const progress = duration ? (time / duration) * 100 : 0;
    const ready = Boolean(url && duration > 0);
    const startPercent = duration && loopStart !== null ? (loopStart / duration) * 100 : 0;
    const endPercent = duration && loopEnd !== null ? (loopEnd / duration) * 100 : 0;

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
           <div className={styles.heroCopy}>
               <p className={styles.eyebrow}><FiMusic /> MINI PROJECT 23 <span className={styles.heroDot} /> WAVENOTE STUDIO</p>
               <h1 className={styles.title}>Listen closely. <span>Mark every moment.</span></h1>
               <p className={styles.intro}>Bring an audio file into a focused workspace, follow its waveform, and place timestamped notes exactly where ideas happen.</p>
               <a className={`${styles.heroAction} projectHeroButton`} href="#wavenote-workspace">Open the studio <FiArrowRight /></a>
               <div className={styles.heroProof}><span><FiClock /> Timestamped notes</span><span><FiFileText /> Export annotations</span></div>
           </div>
           <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>AUDIO ANNOTATION</span><span><i /> STUDIO READY</span></div><img className={styles.heroImage} src={heroArtwork} alt="A flowing audio waveform marked with glowing annotation pins" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiMusic /></span><span><strong>Every sound has a story</strong><small>Capture the moment while you listen</small></span></div></div>
       </header>
                <ReactConcepts
                    summary="A local audio file is decoded in the browser to draw a compact waveform. React state tracks playback position, timestamp notes, search, and loop boundaries, while browser download APIs export your annotations."
                    concepts={["Web Audio API", "Local object URLs", "Accessible waveform seeking", "CSV and JSON export"]}
                />
                <section className={styles.workspace} id="wavenote-workspace" aria-label="WaveNote audio workspace">
                    <article className={styles.audioCard} aria-labelledby="audio-title">
                        <header className={styles.cardHeader}>
                            <div className={styles.cardHeading}>
                                <span className={styles.iconBox} aria-hidden="true"><FiMusic /></span>
                                <div><p className={styles.cardEyebrow}>AUDIO CANVAS</p><h2 className={styles.cardTitle} id="audio-title">Your recording</h2></div>
                            </div>
                            {url && <button className={styles.subtleButton} type="button" onClick={clearAudio}><FiX aria-hidden="true" /><span>Remove audio</span></button>}
                        </header>
                        <div className={styles.audioBody}>
                            <input className={styles.fileInput} ref={inputRef} type="file" accept="audio/*" aria-label="Choose an audio file" onChange={(event) => {
                                const file = event.target.files?.[0];
                                if (file) void loadFile(file);
                                event.target.value = "";
                            }} />
                            {!url ? (
                                <div className={styles.dropArea} onDragOver={(event) => event.preventDefault()} onDrop={(event) => {
                                    event.preventDefault();
                                    void loadFile(event.dataTransfer.files?.[0]);
                                }}>
                                    <span className={styles.uploadIcon} aria-hidden="true"><FiUpload /></span>
                                    <h3>Bring in an audio file</h3>
                                    <p>MP3, WAV, M4A, OGG, and other browser-supported formats</p>
                                    <button className={styles.primaryButton} type="button" onClick={() => inputRef.current?.click()}><FiUpload aria-hidden="true" /><span>Choose audio file</span></button>
                                    <span className={styles.dropHint}>or drop a file here</span>
                                </div>
                            ) : (
                                <>
                                    <div className={styles.fileSummary}>
                                        <span className={styles.fileIcon} aria-hidden="true"><FiFileText /></span>
                                        <div className={styles.fileDetails}><strong title={fileName}>{fileName}</strong><span>{(fileSize / (1024 * 1024)).toFixed(1)} MB <i aria-hidden="true">Ã¢â‚¬Â¢</i> {duration ? formatTime(duration) : "Reading duration"}</span></div>
                                        <button className={styles.replaceButton} type="button" onClick={() => inputRef.current?.click()}>Replace</button>
                                    </div>
                                    <div className={styles.waveSection}>
                                        <div className={styles.timeLabels}><span>PLAYHEAD</span><strong>{formatTime(time)} <small>of {formatTime(duration)}</small></strong></div>
                                        <div className={styles.waveFrame}>
                                            {loading ? (
                                                <div className={styles.waveMessage} role="status"><i aria-hidden="true" />Building waveform in your browser</div>
                                            ) : peaks.length ? (
                                                <svg className={styles.wave} viewBox={"0 0 " + WIDTH + " " + HEIGHT} preserveAspectRatio="none" role="slider" tabIndex={0} aria-label="Audio timeline" aria-valuemin={0} aria-valuemax={Math.ceil(duration)} aria-valuenow={Math.floor(time)} aria-valuetext={formatTime(time) + " of " + formatTime(duration)}
                                                    onClick={(event) => {
                                                        const bounds = event.currentTarget.getBoundingClientRect();
                                                        seek(((event.clientX - bounds.left) / bounds.width) * duration);
                                                    }}
                                                    onKeyDown={(event) => {
                                                        if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
                                                            event.preventDefault();
                                                            seek(time - (event.shiftKey ? 10 : 1));
                                                        } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
                                                            event.preventDefault();
                                                            seek(time + (event.shiftKey ? 10 : 1));
                                                        } else if (event.key === "Home") {
                                                            event.preventDefault();
                                                            seek(0);
                                                        } else if (event.key === "End") {
                                                            event.preventDefault();
                                                            seek(duration);
                                                        }
                                                    }}>
                                                    <rect className={styles.track} width={WIDTH} height={HEIGHT} rx="12" />
                                                    {validLoop && <rect className={styles.loopRange} x={(startPercent / 100) * WIDTH} y="0" width={((endPercent - startPercent) / 100) * WIDTH} height={HEIGHT} />}
                                                    {peaks.map((peak, index) => {
                                                        const step = WIDTH / peaks.length;
                                                        const barHeight = Math.max(3, peak * 112);
                                                        const x = index * step + step * 0.22;
                                                        return <rect className={x / WIDTH * 100 <= progress ? styles.playedBar : styles.bar} key={index} x={x} y={(HEIGHT - barHeight) / 2} width={Math.max(1.4, step * 0.5)} height={barHeight} rx="1" />;
                                                    })}
                                                    {markers.map((marker) => <line className={styles.markerLine} key={marker.id} x1={(marker.time / duration) * WIDTH} x2={(marker.time / duration) * WIDTH} y1="8" y2={HEIGHT - 8} />)}
                                                    <line className={styles.playhead} x1={(progress / 100) * WIDTH} x2={(progress / 100) * WIDTH} y1="0" y2={HEIGHT} />
                                                </svg>
                                            ) : <div className={styles.waveMessage} role="status">{message || "Waveform is unavailable for this file. Playback may still work."}</div>}
                                        </div>
                                        <div className={styles.ruler} aria-hidden="true"><span>00:00</span><span>{formatTime(duration / 2)}</span><span>{formatTime(duration)}</span></div>
                                        <p className={styles.waveHint}>Click the waveform to seek. Use arrow keys for one second steps.</p>
                                    </div>
                                    <audio className={styles.hiddenAudio} ref={audioRef} src={url} preload="metadata" aria-hidden="true"
                                        onLoadedMetadata={(event) => {
                                            if (Number.isFinite(event.currentTarget.duration)) setDuration(event.currentTarget.duration);
                                        }}
                                        onTimeUpdate={() => {
                                            if (!audioRef.current) return;
                                            if (loopOn && validLoop && audioRef.current.currentTime >= loopEnd) {
                                                audioRef.current.currentTime = loopStart;
                                                setTime(loopStart);
                                            } else setTime(audioRef.current.currentTime);
                                        }}
                                        onPlay={() => setPlaying(true)}
                                        onPause={() => setPlaying(false)}
                                        onEnded={() => {
                                            if (loopOn && validLoop && audioRef.current) {
                                                audioRef.current.currentTime = loopStart;
                                                void audioRef.current.play();
                                            } else {
                                                setTime(duration);
                                                setPlaying(false);
                                            }
                                        }}
                                    />
                                    <div className={styles.transport}>
                                        <button className={styles.transportButton} type="button" aria-label="Back 10 seconds" disabled={!ready} onClick={() => seek(time - 10)}><FiSkipBack aria-hidden="true" /><small>10</small></button>
                                        <button className={styles.playButton} type="button" aria-label={playing ? "Pause audio" : "Play audio"} disabled={!ready} onClick={() => void togglePlayback()}>{playing ? <FiPause aria-hidden="true" /> : <FiPlay aria-hidden="true" />}<span>{playing ? "Pause" : "Play"}</span></button>
                                        <button className={styles.transportButton} type="button" aria-label="Forward 10 seconds" disabled={!ready} onClick={() => seek(time + 10)}><FiSkipForward aria-hidden="true" /><small>10</small></button>
                                    </div>
                                    <section className={styles.loopPanel} aria-label="Loop controls">
                                        <div className={styles.loopHeading}><span className={styles.loopIcon} aria-hidden="true"><FiRepeat /></span><div><strong>Loop a section</strong><small>Set the start and end from the playhead</small></div></div>
                                        <div className={styles.loopControls}>
                                            <button className={styles.loopPoint} type="button" disabled={!ready} onClick={() => {
                                                setLoopStart(time);
                                                if (loopEnd !== null && time >= loopEnd) {
                                                    setLoopEnd(null);
                                                    setLoopOn(false);
                                                }
                                                setMessage("Loop start set at " + formatTime(time) + ".");
                                            }}><span>Set start</span><strong>{loopStart === null ? "--:--" : formatTime(loopStart)}</strong></button>
                                            <button className={styles.loopPoint} type="button" disabled={!ready || loopStart === null} onClick={() => {
                                                if (loopStart === null || time <= loopStart) {
                                                    setMessage("Set the loop end after its start point.");
                                                    return;
                                                }
                                                setLoopEnd(time);
                                                setLoopOn(true);
                                                setMessage("Loop section set from " + formatTime(loopStart) + " to " + formatTime(time) + ".");
                                            }}><span>Set end</span><strong>{loopEnd === null ? "--:--" : formatTime(loopEnd)}</strong></button>
                                            <button className={styles.loopToggle} type="button" aria-pressed={loopOn} disabled={!validLoop} onClick={() => setLoopOn((value) => !value)}>{loopOn ? "Loop on" : "Loop off"}</button>
                                        </div>
                                    </section>
                                    <form className={styles.markerForm} onSubmit={addMarker}>
                                        <div className={styles.formHeading}><label htmlFor="wavenote-note">Add a note at</label><span><FiClock aria-hidden="true" />{formatTime(time)}</span></div>
                                        <div className={styles.inputRow}>
                                            <input id="wavenote-note" value={draft} maxLength={160} placeholder="What should you remember here?" disabled={!ready} onChange={(event) => setDraft(event.target.value)} />
                                            <button className={styles.addButton} type="submit" disabled={!ready || !draft.trim()}><FiPlus aria-hidden="true" /><span>Add note</span></button>
                                        </div>
                                    </form>
                                </>
                            )}
                            {message && <p className={styles.feedback} role="status">{message}</p>}
                            <p className={styles.privacyNote}>Your audio stays in this browser. WaveNote does not upload or save the recording.</p>
                        </div>
                    </article>
                    <aside className={styles.notesCard} aria-labelledby="notes-title">
                        <header className={styles.notesHeader}>
                            <div className={styles.cardHeading}><span className={styles.iconBox} aria-hidden="true"><FiFileText /></span><div><p className={styles.cardEyebrow}>TIMESTAMP NOTES</p><h2 className={styles.cardTitle} id="notes-title">Annotations</h2></div></div>
                            <span className={styles.noteCount}>{markers.length} {markers.length === 1 ? "NOTE" : "NOTES"}</span>
                        </header>
                        <div className={styles.notesBody}>
                            {markers.length > 0 && <label className={styles.searchField}><FiSearch aria-hidden="true" /><span className={styles.srOnly}>Search annotations</span><input type="search" placeholder="Find a note..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>}
                            {shownMarkers.length ? (
                                <ol className={styles.markerList}>
                                    {shownMarkers.map((marker, index) => (
                                        <li className={styles.markerItem} key={marker.id}>
                                            <button className={styles.markerJump} type="button" onClick={() => seek(marker.time)}><span className={styles.markerIndex}>{String(index + 1).padStart(2, "0")}</span><span className={styles.markerCopy}><strong>{marker.note}</strong><small>{formatTime(marker.time)}</small></span></button>
                                            <button className={styles.removeMarker} type="button" aria-label={"Remove note at " + formatTime(marker.time)} onClick={() => setMarkers((items) => items.filter((item) => item.id !== marker.id))}><FiTrash2 aria-hidden="true" /></button>
                                        </li>
                                    ))}
                                </ol>
                            ) : <div className={styles.emptyNotes}><span className={styles.emptyIcon} aria-hidden="true"><FiMusic /></span><strong>{markers.length ? "No notes match" : "Your notes will appear here"}</strong><p>{markers.length ? "Try a different search term." : "Move the playhead and add a note to mark a moment."}</p></div>}
                            <footer className={styles.exportPanel}>
                                <div><strong>Take your notes with you</strong><span>Export timestamps and text for later.</span></div>
                                <div className={styles.exportButtons}>
                                    <button className={styles.exportButton} type="button" disabled={!markers.length} onClick={() => exportNotes("csv")}><FiDownload aria-hidden="true" /><span>CSV</span></button>
                                    <button className={styles.exportButton} type="button" disabled={!markers.length} onClick={() => exportNotes("json")}><FiDownload aria-hidden="true" /><span>JSON</span></button>
                                </div>
                            </footer>
                        </div>
                    </aside>
                </section>
            </main>
        </div>
    );
};

export default WaveNote;