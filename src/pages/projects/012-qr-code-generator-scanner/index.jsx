import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { BrowserMultiFormatReader } from "@zxing/browser";
import { FiArrowRight, FiCamera, FiCheck, FiCopy, FiDownload, FiGrid, FiLink, FiRefreshCw, FiType } from "react-icons/fi";
import heroArtwork from "./images/qr-studio-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import styles from "./styles.module.css";

const QRCodeProject = () => {
    const [mode, setMode] = useState("create");
    const [text, setText] = useState("https://www.ashishranjan.net/");
    const [size, setSize] = useState("256");
    const [correction, setCorrection] = useState("M");
    const [foreground, setForeground] = useState("#111827");
    const [background, setBackground] = useState("#ffffff");
    const [qrImage, setQrImage] = useState("");
    const [generationError, setGenerationError] = useState("");
    const [isScanning, setIsScanning] = useState(false);
    const [scanError, setScanError] = useState("");
    const [scannedText, setScannedText] = useState("");
    const [copied, setCopied] = useState(false);
    const videoRef = useRef(null);

    useEffect(() => {
        let active = true;
        setGenerationError("");
        if (!text.trim()) {
            setQrImage("");
            return () => { active = false; };
        }
        QRCode.toDataURL(text.trim(), {
            width: Number(size),
            margin: 2,
            errorCorrectionLevel: correction,
            color: { dark: foreground, light: background },
        }).then((image) => {
            if (active) setQrImage(image);
        }).catch(() => {
            if (active) {
                setQrImage("");
                setGenerationError("This text is too long for a QR code. Try shortening it.");
            }
        });
        return () => { active = false; };
    }, [text, size, correction, foreground, background]);

    useEffect(() => {
        if (!isScanning || mode !== "scan") return undefined;
        let active = true;
        let controls;
        const reader = new BrowserMultiFormatReader();
        reader.decodeFromVideoDevice(undefined, videoRef.current, (result) => {
            if (!result || !active) return;
            setScannedText(result.getText());
            setScanError("");
            setIsScanning(false);
            controls?.stop();
        }).then((cameraControls) => {
            controls = cameraControls;
            if (!active) controls.stop();
        }).catch((error) => {
            if (!active) return;
            setIsScanning(false);
            setScanError(error?.message || "Camera could not start. Check camera permission and try again.");
        });
        return () => {
            active = false;
            controls?.stop();
        };
    }, [isScanning, mode]);

    const startScan = () => {
        setScannedText("");
        setScanError("");
        setIsScanning(true);
    };
    const copyResult = async () => {
        try {
            await navigator.clipboard.writeText(scannedText);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            setScanError("Clipboard access is unavailable in this browser.");
        }
    };
    const downloadQr = () => {
        if (!qrImage) return;
        const link = document.createElement("a");
        link.href = qrImage;
        link.download = "qr-code.png";
        link.click();
    };
    const isWebLink = /^https?:\/\//i.test(scannedText);

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiGrid /> MINI PROJECT 12 <span className={styles.heroDot} /> QR STUDIO</p>
                        <h1 className={styles.title}>Make a little <span>link go a long way.</span></h1>
                        <p className={styles.intro}>Turn a link or message into a ready-to-share QR code, then scan codes straight from your camera in one tidy workspace.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#qr-workspace">Explore QR tools <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiDownload /> Download PNG</span><span><FiCamera /> Scan with camera</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>QR STUDIO</span><span><i /> READY TO SHARE</span></div><img className={styles.heroImage} src={heroArtwork} alt="A geometric QR tile framed by a glass scanning lens" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiCheck /></span><span><strong>One scan away</strong><small>Make every destination easy to reach</small></span></div></div>
                </header>
                <ReactConcepts
                    summary="Controlled inputs update QR settings, an effect regenerates the image when options change, and camera scan results flow into React state."
                    concepts={["Controlled inputs", "Effects and async updates", "Camera stream"]}
                />
                <section className={styles.workspace} id="qr-workspace" aria-label="QR code tools">
                    <div className={styles.tabs} role="tablist" aria-label="Choose QR tool">
                        <button className={mode === "create" ? styles.activeTab : styles.tab} type="button" role="tab" aria-selected={mode === "create"} aria-controls="create-panel" onClick={() => { setIsScanning(false); setMode("create"); }}>
                            <FiGrid aria-hidden="true" /> Create QR
                        </button>
                        <button className={mode === "scan" ? styles.activeTab : styles.tab} type="button" role="tab" aria-selected={mode === "scan"} aria-controls="scan-panel" onClick={() => setMode("scan")}>
                            <FiCamera aria-hidden="true" /> Scan QR
                        </button>
                    </div>
                    {mode === "create" ? (
                        <div className={styles.createPanel} id="create-panel" role="tabpanel">
                            <div className={styles.settings}>
                                <div className={styles.sectionHeading}>
                                    <span className={styles.icon}><FiType aria-hidden="true" /></span>
                                    <div><p className={styles.cardEyebrow}>QR CONTENT</p><h2 className={styles.cardTitle}>What should this code open?</h2></div>
                                </div>
                                <label className={styles.fieldLabel} htmlFor="qr-content">URL or text</label>
                                <textarea className={styles.textInput} id="qr-content" value={text} onChange={(event) => setText(event.target.value)} placeholder="Paste a URL or type a message..." rows="4" maxLength="2500" />
                                <div className={styles.inputMeta}><span>Links and plain text are supported</span><span>{text.length} / 2500</span></div>
                                <div className={styles.options}>
                                    <label className={styles.optionField}><span>Image size</span>
                                        <select value={size} onChange={(event) => setSize(event.target.value)}>
                                            <option value="192">Small - 192 px</option><option value="256">Medium - 256 px</option><option value="320">Large - 320 px</option>
                                        </select>
                                    </label>
                                    <label className={styles.optionField}><span>Error correction</span>
                                        <select value={correction} onChange={(event) => setCorrection(event.target.value)}>
                                            <option value="L">Low</option><option value="M">Medium</option><option value="Q">Quartile</option><option value="H">High</option>
                                        </select>
                                    </label>
                                </div>
                                <div className={styles.colors}>
                                    <label className={styles.colorField}><input type="color" value={foreground} onChange={(event) => setForeground(event.target.value)} /><span><strong>Code color</strong><small>{foreground.toUpperCase()}</small></span></label>
                                    <label className={styles.colorField}><input type="color" value={background} onChange={(event) => setBackground(event.target.value)} /><span><strong>Background</strong><small>{background.toUpperCase()}</small></span></label>
                                </div>
                                {generationError && <p className={styles.error} role="alert">{generationError}</p>}
                            </div>
                            <aside className={styles.previewCard} aria-label="Generated QR code preview">
                                <div className={styles.previewHeader}><div><p className={styles.cardEyebrow}>LIVE PREVIEW</p><h2 className={styles.cardTitle}>Your QR code</h2></div><span className={styles.ready}>Ready</span></div>
                                <div className={styles.qrFrame}>
                                    {qrImage ? <img className={styles.qrImage} src={qrImage} alt={"QR code for " + text} /> : <div className={styles.qrEmpty}><FiGrid aria-hidden="true" /><span>Enter text to create a QR code</span></div>}
                                </div>
                                <p className={styles.previewHint}>{text.trim() ? "Scan it with a phone camera to open the content." : "Your QR code preview will appear here."}</p>
                                <button className={styles.primaryButton} type="button" onClick={downloadQr} disabled={!qrImage}><FiDownload aria-hidden="true" /> Download PNG</button>
                            </aside>
                        </div>
                    ) : (
                        <div className={styles.scanPanel} id="scan-panel" role="tabpanel">
                            <section className={styles.scanner}>
                                <div className={styles.sectionHeading}>
                                    <span className={styles.icon}><FiCamera aria-hidden="true" /></span>
                                    <div><p className={styles.cardEyebrow}>DEVICE CAMERA</p><h2 className={styles.cardTitle}>Scan a QR code</h2></div>
                                </div>
                                <p className={styles.scanHint}>Allow camera access, then hold a QR code inside the frame. Scanning runs on this device.</p>
                                <div className={styles.cameraFrame}>
                                    <video ref={videoRef} className={isScanning ? styles.video : styles.videoHidden} muted playsInline aria-label="Camera QR scan preview" />
                                    {!isScanning && <div className={styles.cameraEmpty}><span className={styles.cameraIcon}><FiCamera /></span><strong>Camera is off</strong><span>Start scanning to request camera access.</span></div>}
                                    {isScanning && <span className={styles.scanFrame} aria-hidden="true" />}
                                </div>
                                {scanError && <p className={styles.error} role="alert">{scanError}</p>}
                                <button className={isScanning ? styles.secondaryButton : styles.primaryButton} type="button" onClick={isScanning ? () => setIsScanning(false) : startScan}>
                                    <FiCamera aria-hidden="true" /> {isScanning ? "Stop camera" : "Start scanning"}
                                </button>
                            </section>
                            <aside className={styles.resultCard} aria-live="polite">
                                <p className={styles.cardEyebrow}>SCAN RESULT</p><h2 className={styles.cardTitle}>Decoded content</h2>
                                {scannedText ? <>
                                    <div className={styles.resultText}>{scannedText}</div>
                                    <div className={styles.resultActions}>
                                        <button className={styles.secondaryButton} type="button" onClick={copyResult}>{copied ? <FiCheck /> : <FiCopy />}{copied ? "Copied" : "Copy text"}</button>
                                        {isWebLink && <a className={styles.secondaryButton} href={scannedText} target="_blank" rel="noreferrer"><FiLink />Open link</a>}
                                    </div>
                                </> : <div className={styles.resultEmpty}><FiGrid /><p>Scan a code and its text or link will show up here.</p></div>}
                            </aside>
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};

export default QRCodeProject;
