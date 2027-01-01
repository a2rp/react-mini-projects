import { useState } from "react";
import { FiActivity, FiArrowRight, FiCheckCircle, FiRefreshCw } from "react-icons/fi";
import styles from "./styles.module.css";
import heroArtwork from "./images/bmi-calculator-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";

const initialWeight = "70";
const initialHeight = "170";

const getBmiDetails = (bmi) => {
    if (bmi < 18.5) {
        return {
            label: "Underweight",
            description: "Below the commonly used healthy range.",
            tone: styles.underweight,
        };
    }

    if (bmi < 25) {
        return {
            label: "Healthy range",
            description: "Within the commonly used healthy range.",
            tone: styles.healthy,
        };
    }

    if (bmi < 30) {
        return {
            label: "Overweight",
            description: "Above the commonly used healthy range.",
            tone: styles.overweight,
        };
    }

    return {
        label: "Obesity range",
        description: "In a higher range on the BMI scale.",
        tone: styles.obesity,
    };
};

const BmiCalculator = () => {
    const [weight, setWeight] = useState(initialWeight);
    const [height, setHeight] = useState(initialHeight);
    const weightValue = Number(weight);
    const heightValue = Number(height);
    const isValid = Number.isFinite(weightValue) && weightValue > 0 &&
        Number.isFinite(heightValue) && heightValue > 0;
    const bmi = isValid ? weightValue / ((heightValue / 100) ** 2) : null;
    const roundedBmi = bmi === null ? null : Number(bmi.toFixed(1));
    const result = roundedBmi === null ? null : getBmiDetails(roundedBmi);
    const scalePosition = roundedBmi === null
        ? 0
        : Math.min(100, Math.max(0, ((roundedBmi - 15) / 25) * 100));

    const resetForm = () => {
        setWeight(initialWeight);
        setHeight(initialHeight);
    };

    return (
        <div className={styles.page}>
            <main className={styles.container}>

                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiActivity aria-hidden="true" /> MINI PROJECT 07 <span className={styles.heroDot} /> WELLNESS TOOLKIT</p>
                        <h1 className={styles.title}>Understand the <span>number.</span></h1>
                        <p className={styles.intro}>Enter a height and weight to explore how the BMI formula works. See the calculation and its broad range update as you change either measurement.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#form-title"><span>Calculate your BMI</span><FiArrowRight aria-hidden="true" /></a>
                        <div className={styles.heroProof} aria-label="Calculator features">
                            <span><FiActivity aria-hidden="true" /> Instant calculation</span>
                            <span><FiCheckCircle aria-hidden="true" /> Clear range guide</span>
                            <span><FiRefreshCw aria-hidden="true" /> Easy to reset</span>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <div className={styles.heroVisualTop}><span><FiActivity aria-hidden="true" /> BMI EXPLORER</span><span><i /> LIVE RESULT</span></div>
                        <img className={styles.heroImage} src={heroArtwork} alt="Mint measuring tape, scale and abstract wellness chart" />
                        <div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiCheckCircle aria-hidden="true" /></span><span><strong>A simple screening measure</strong><small>Explore the formula and ranges</small></span></div>
                    </div>
                </header>

                <ReactConcepts
                    summary="Controlled inputs keep weight and height in React state. BMI is derived from those values, and conditional styling updates the displayed range."
                    concepts={["Controlled inputs", "Derived calculations", "Conditional styling"]}
                />

                <div className={styles.workspace}>
                    <section className={styles.formCard} aria-labelledby="form-title">
                        <div className={styles.cardHeader}>
                            <div>
                                <p className={styles.cardEyebrow}>YOUR MEASUREMENTS</p>
                                <h2 className={styles.cardTitle} id="form-title">Enter your details</h2>
                            </div>
                            <button className={styles.resetButton} type="button" onClick={resetForm}>
                                <FiRefreshCw aria-hidden="true" />
                                <span>Reset</span>
                            </button>
                        </div>

                        <div className={styles.fields}>
                            <label className={styles.field} htmlFor="bmi-weight">
                                <span className={styles.fieldLabel}>Weight</span>
                                <span className={styles.inputWrap}>
                                    <input
                                        id="bmi-weight"
                                        type="number"
                                        inputMode="decimal"
                                        min="1"
                                        max="500"
                                        step="0.1"
                                        value={weight}
                                        onChange={(event) => setWeight(event.target.value)}
                                    />
                                    <span className={styles.unit}>kg</span>
                                </span>
                                <span className={styles.fieldHint}>Enter a value from 1 to 500 kg.</span>
                            </label>

                            <label className={styles.field} htmlFor="bmi-height">
                                <span className={styles.fieldLabel}>Height</span>
                                <span className={styles.inputWrap}>
                                    <input
                                        id="bmi-height"
                                        type="number"
                                        inputMode="decimal"
                                        min="50"
                                        max="260"
                                        step="0.1"
                                        value={height}
                                        onChange={(event) => setHeight(event.target.value)}
                                    />
                                    <span className={styles.unit}>cm</span>
                                </span>
                                <span className={styles.fieldHint}>Enter a value from 50 to 260 cm.</span>
                            </label>
                        </div>

                        <p className={styles.formHint}>
                            This demo uses metric measurements and adult BMI ranges for ages 20 and older. BMI is calculated as weight in
                            kilograms divided by height in metres squared.
                        </p>
                    </section>

                    <section className={styles.resultCard + " " + (result?.tone || "")} aria-labelledby="result-title">
                        <div className={styles.resultTop}>
                            <div>
                                <p className={styles.cardEyebrow}>YOUR RESULT</p>
                                <h2 className={styles.cardTitle} id="result-title">Body mass index</h2>
                            </div>
                            <span className={styles.resultIcon} aria-hidden="true"><FiActivity /></span>
                        </div>

                        {result ? (
                            <div aria-live="polite" aria-atomic="true">
                                <p className={styles.bmiValue}>{roundedBmi.toFixed(1)}</p>
                                <p className={styles.category}>{result.label}</p>
                                <p className={styles.resultDescription}>{result.description}</p>
                            </div>
                        ) : (
                            <div className={styles.invalidResult} role="status">
                                Enter a weight and height greater than zero to see your result.
                            </div>
                        )}

                        <div
                            className={styles.scale}
                            role="meter"
                            aria-label="BMI range"
                            aria-valuemin="15"
                            aria-valuemax="40"
                            aria-valuenow={roundedBmi === null ? undefined : Math.min(40, Math.max(15, roundedBmi))}
                            aria-valuetext={result ? result.label : "Waiting for valid measurements"}
                        >
                            {roundedBmi !== null && (
                                <span className={styles.scaleMarker} style={{ left: scalePosition + "%" }} />
                            )}
                        </div>
                        <div className={styles.scaleLabels} aria-hidden="true">
                            <span>15</span>
                            <span>18.5</span>
                            <span>25</span>
                            <span>30</span>
                            <span>40+</span>
                        </div>
                        <p className={styles.resultFootnote}>
                            BMI is a general screening measure and does not describe body composition.
                        </p>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default BmiCalculator;