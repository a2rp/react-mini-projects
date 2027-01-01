import { FiArrowRight, useState } from "react";
import { FiArrowRight,
    FiAlertCircle,
    FiCloud,
    FiDroplet,
    FiEye,
    FiKey,
    FiMapPin,
    FiNavigation,
    FiSearch,
    FiSunrise,
    FiSunset,
    FiThermometer,
    FiWind,
} from "react-icons/fi";
import heroArtwork from "./images/weather-horizon-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import { FiArrowRight,
    findCityCoordinates,
    getCurrentWeather,
    getFiveDayForecast,
    getReverseLocation,
} from "./weatherApi";
import styles from "./styles.module.css";

const configuredApiKey = import.meta.env.VITE_OPENWEATHER_API_KEY || "";

const getDailyForecast = (forecast) => {
    const timezoneOffset = forecast.city.timezone;
    const days = new Map();

    forecast.list.forEach((entry) => {
        const localDate = new Date((entry.dt + timezoneOffset) * 1000);
        const year = localDate.getUTCFullYear();
        const month = String(localDate.getUTCMonth() + 1).padStart(2, "0");
        const day = String(localDate.getUTCDate()).padStart(2, "0");
        const dateKey = `${year}-${month}-${day}`;
        const localHour = localDate.getUTCHours();
        const existingDay = days.get(dateKey);

        if (!existingDay) {
            days.set(dateKey, {
                dateKey,
                min: entry.main.temp_min,
                max: entry.main.temp_max,
                representative: entry,
                representativeHourDistance: Math.abs(localHour - 12),
            });
            return;
        }

        existingDay.min = Math.min(existingDay.min, entry.main.temp_min);
        existingDay.max = Math.max(existingDay.max, entry.main.temp_max);

        const hourDistance = Math.abs(localHour - 12);
        if (hourDistance < existingDay.representativeHourDistance) {
            existingDay.representative = entry;
            existingDay.representativeHourDistance = hourDistance;
        }
    });

    return [...days.values()].slice(0, 5);
};

const formatDay = (dateKey) => new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
}).format(new Date(`${dateKey}T00:00:00Z`));

const formatLocalTime = (unixTime, timezoneOffset) => new Intl.DateTimeFormat(undefined, {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
}).format(new Date((unixTime + timezoneOffset) * 1000));

const WeatherIcon = ({ icon, description, className }) => (
    <img
        className={className}
        src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
        alt=""
        title={description}
    />
);

const WeatherDashboard = () => {
    const [apiKey, setApiKey] = useState(configuredApiKey);
    const [city, setCity] = useState("");
    const [unit, setUnit] = useState("metric");
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState(null);
    const [place, setPlace] = useState(null);
    const [lastLocation, setLastLocation] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingAction, setLoadingAction] = useState("");
    const [error, setError] = useState("");

    const loadWeather = async (location, selectedUnit = unit, action = "city") => {
        setIsLoading(true);
        setLoadingAction(action);
        setError("");
        setWeather(null);
        setForecast(null);
        setPlace(null);
        setLastLocation(location);

        try {
            if (!apiKey.trim()) throw new Error("MISSING_API_KEY");
            let coordinates;
            let searchedPlace = null;
            if (location.type === "city") {
                searchedPlace = await findCityCoordinates(location.city, apiKey.trim());
                if (!searchedPlace) throw new Error("CITY_NOT_FOUND");
                coordinates = { lat: searchedPlace.lat, lon: searchedPlace.lon };
            } else {
                coordinates = { lat: location.lat, lon: location.lon };
            }
            const [currentWeather, fiveDayForecast, reversePlace] = await Promise.all([
                getCurrentWeather(coordinates, apiKey.trim(), selectedUnit),
                getFiveDayForecast(coordinates, apiKey.trim(), selectedUnit),
                getReverseLocation(coordinates, apiKey.trim()).catch(() => null),
            ]);
            setWeather(currentWeather);
            setForecast(fiveDayForecast);
            setPlace(reversePlace || searchedPlace || { name: currentWeather.name, country: currentWeather.sys?.country });
        } catch (requestError) {
            if (requestError.message === "MISSING_API_KEY") setError("Enter an OpenWeatherMap API key to load weather data.");
            else if (requestError.message === "CITY_NOT_FOUND") setError("We could not find that city. Check the spelling and try again.");
            else if (requestError.response?.status === 401) setError("That API key was not accepted. Check the key and its activation status.");
            else if (requestError.response?.status === 429) setError("The weather service request limit was reached. Try again later.");
            else if (requestError.request) setError("Could not reach the weather service. Check your connection and try again.");
            else setError("Weather data could not be loaded. Please try again.");
        } finally {
            setIsLoading(false);
            setLoadingAction("");
        }
    };
    const handleCitySearch = (event) => {
        event.preventDefault();
        const searchTerm = city.trim();
        if (!searchTerm) {
            setError("Enter a city name to search.");
            return;
        }

        loadWeather({ type: "city", city: searchTerm });
    };

    const handleGeolocation = () => {
        setError("");
        if (!navigator.geolocation) {
            setError("Location access is not available in this browser.");
            return;
        }
        setLoadingAction("location");
        navigator.geolocation.getCurrentPosition(
            ({ coords }) => loadWeather({ type: "coordinates", lat: coords.latitude, lon: coords.longitude }, unit, "location"),
            (locationError) => {
                if (locationError.code === locationError.PERMISSION_DENIED) setError("Location permission was denied. Allow access or search by city instead.");
                else if (locationError.code === locationError.TIMEOUT) setError("Your location took too long to load. Try again or search by city.");
                else setError("Your location could not be determined. Try searching by city.");
                setLoadingAction("");
            },
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
        );
    };
    const handleUnitChange = (nextUnit) => {
        if (nextUnit === unit) return;
        setUnit(nextUnit);
        if (lastLocation) loadWeather(lastLocation, nextUnit, nextUnit);
    };

    const dailyForecast = forecast ? getDailyForecast(forecast) : [];
    const temperatureUnit = unit === "metric" ? "\u00B0C" : "\u00B0F";
    const windUnit = unit === "metric" ? "m/s" : "mph";
    const formatTemperature = (value) => `${Math.round(value)}${temperatureUnit}`;
    const timezoneOffset = weather?.timezone ?? 0;
    const currentCondition = weather?.weather?.[0];
    const isBusy = isLoading || Boolean(loadingAction);
    const countryName = (code) => {
        if (!code) return "";
        try {
            return new Intl.DisplayNames(["en"], { type: "region" }).of(code) || code;
        } catch {
            return code;
        }
    };
    const fullLocation = [
        place?.name || weather?.name,
        place?.state,
        countryName(place?.country || weather?.sys?.country),
    ].filter(Boolean).filter((part, index, parts) => parts.findIndex((value) => value.toLowerCase() === part.toLowerCase()) === index).join(", ");

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiCloud /> MINI PROJECT 13 <span className={styles.heroDot} /> WEATHER, AT A GLANCE</p>
                        <h1 className={styles.title}>Find your <span>clear skies.</span></h1>
                        <p className={styles.intro}>See the conditions around you and the days ahead. Search any city or let your location bring the local forecast into view.</p>
                        <a className={styles.heroAction} href="#weather-workspace">Check the forecast <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiMapPin /> Any city</span><span><FiSunrise /> Five-day outlook</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>LOCAL CONDITIONS</span><span><i /> LIVE FORECAST</span></div><img className={styles.heroImage} src={heroArtwork} alt="A glowing sunrise breaking through clouds above a mountain horizon" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiSunrise /></span><span><strong>Your day, in view</strong><small>Current weather and what comes next</small></span></div></div>
                </header>

                <ReactConcepts
                    summary="Axios loads city coordinates, current conditions, and forecast data. React state tracks the search, units, loading and error states, while browser geolocation can supply coordinates directly."
                    concepts={["Shared Axios instance", "Async state and error handling", "Geolocation API", "Conditional rendering"]}
                />

                <section className={styles.workspace} id="weather-workspace" aria-label="Weather dashboard">
                    <div className={styles.searchPanel}>
                        <div className={styles.panelHeading}>
                            <span className={styles.icon}><FiCloud aria-hidden="true" /></span>
                            <div>
                                <p className={styles.cardEyebrow}>LOOK UP CONDITIONS</p>
                                <h2 className={styles.cardTitle}>Where do you want the forecast?</h2>
                            </div>
                        </div>

                        <label className={styles.field}>
                            <span><FiKey aria-hidden="true" /> OpenWeatherMap API key</span>
                            <input
                                type="password"
                                autoComplete="off"
                                value={apiKey}
                                onChange={(event) => setApiKey(event.target.value)}
                                placeholder="Paste your API key"
                            />
                            <small>
                                The key stays in this page session. <a href="https://home.openweathermap.org/api_keys" target="_blank" rel="noreferrer">Get an API key</a>
                            </small>
                        </label>

                        <form className={styles.searchForm} onSubmit={handleCitySearch}>
                            <label className={styles.field} htmlFor="weather-city">
                                <span><FiMapPin aria-hidden="true" /> City</span>
                                <input
                                    id="weather-city"
                                    type="search"
                                    value={city}
                                    onChange={(event) => setCity(event.target.value)}
                                    placeholder="For example, Bengaluru"
                                    autoComplete="address-level2"
                                />
                            </label>
                            <div className={styles.searchActions}>
                                <button className={styles.primaryButton} type="submit" disabled={isBusy} aria-busy={loadingAction === "city"}>
                                    {loadingAction === "city" ? <><span className={styles.buttonSpinner} aria-hidden="true" /> Searching...</> : <><FiSearch aria-hidden="true" /> Search city</>}
                                </button>
                                <button className={styles.secondaryButton} type="button" onClick={handleGeolocation} disabled={isBusy} aria-busy={loadingAction === "location"}>
                                    {loadingAction === "location" ? <><span className={styles.buttonSpinner} aria-hidden="true" /> Getting location...</> : <><FiNavigation aria-hidden="true" /> Use my location</>}
                                </button>
                            </div>
                        </form>

                        <div className={styles.units} aria-label="Temperature units">
                            <span>Temperature</span>
                            <div className={styles.unitSwitch}>
                                <button type="button" className={unit === "metric" ? styles.unitActive : styles.unitButton} aria-pressed={unit === "metric"} disabled={isBusy} onClick={() => handleUnitChange("metric")}>{loadingAction === "metric" ? <span className={styles.buttonSpinner} aria-hidden="true" /> : "\u00B0C"}</button>
                                <button type="button" className={unit === "imperial" ? styles.unitActive : styles.unitButton} aria-pressed={unit === "imperial"} disabled={isBusy} onClick={() => handleUnitChange("imperial")}>{loadingAction === "imperial" ? <span className={styles.buttonSpinner} aria-hidden="true" /> : "\u00B0F"}</button>
                            </div>
                        </div>
                        {error && <p className={styles.error} role="alert"><FiAlertCircle aria-hidden="true" /> {error}</p>}
                    </div>

                    {weather && forecast ? (
                        <div className={styles.results} aria-live="polite">
                            <section className={styles.currentCard} aria-labelledby="current-weather-title">
                                <div className={styles.currentTopline}>
                                    <div>
                                        <p className={styles.cardEyebrow}>CURRENT CONDITIONS</p>
                                        <h2 className={styles.location} id="current-weather-title">
                                            <FiMapPin aria-hidden="true" /> {fullLocation}
                                        </h2>
                                    </div>
                                    <span className={styles.updatedAt}>Updated {formatLocalTime(weather.dt, timezoneOffset)}</span>
                                </div>
                                <div className={styles.currentSummary}>
                                    <WeatherIcon icon={currentCondition?.icon} description={currentCondition?.description} className={styles.currentIcon} />
                                    <div>
                                        <p className={styles.temperature}>{formatTemperature(weather.main.temp)}</p>
                                        <p className={styles.condition}>{currentCondition?.description}</p>
                                        <p className={styles.highLow}>H: {formatTemperature(weather.main.temp_max)} <span aria-hidden="true">{"\u00B7"}</span> L: {formatTemperature(weather.main.temp_min)}</p>
                                    </div>
                                </div>
                                <dl className={styles.weatherStats}>
                                    <div className={styles.stat}><dt><FiThermometer aria-hidden="true" /> Feels like</dt><dd>{formatTemperature(weather.main.feels_like)}</dd></div>
                                    <div className={styles.stat}><dt><FiDroplet aria-hidden="true" /> Humidity</dt><dd>{weather.main.humidity}%</dd></div>
                                    <div className={styles.stat}><dt><FiWind aria-hidden="true" /> Wind</dt><dd>{weather.wind.speed} {windUnit}</dd></div>
                                    <div className={styles.stat}><dt><FiEye aria-hidden="true" /> Visibility</dt><dd>{weather.visibility != null ? `${(weather.visibility / 1000).toFixed(1)} km` : "-"}</dd></div>
                                    <div className={styles.stat}><dt><FiSunrise aria-hidden="true" /> Sunrise</dt><dd>{formatLocalTime(weather.sys.sunrise, timezoneOffset)}</dd></div>
                                    <div className={styles.stat}><dt><FiSunset aria-hidden="true" /> Sunset</dt><dd>{formatLocalTime(weather.sys.sunset, timezoneOffset)}</dd></div>
                                </dl>
                            </section>

                            <section className={styles.forecastSection} aria-labelledby="forecast-title">
                                <div className={styles.forecastHeading}>
                                    <div>
                                        <p className={styles.cardEyebrow}>PLAN AHEAD</p>
                                        <h2 className={styles.cardTitle} id="forecast-title">5-day forecast</h2>
                                    </div>
                                    <span className={styles.forecastUnit}>Daily outlook</span>
                                </div>
                                <div className={styles.forecastGrid}>
                                    {dailyForecast.map((day, index) => {
                                        const condition = day.representative.weather?.[0];
                                        return (
                                            <article className={styles.forecastDay} key={day.dateKey}>
                                                <h3>{index === 0 ? "Today" : formatDay(day.dateKey)}</h3>
                                                <WeatherIcon icon={condition?.icon} description={condition?.description} className={styles.forecastIcon} />
                                                <p className={styles.forecastCondition}>{condition?.description}</p>
                                                <p className={styles.forecastTemperatures}>
                                                    <strong>{formatTemperature(day.max)}</strong>
                                                    <span>{formatTemperature(day.min)}</span>
                                                </p>
                                            </article>
                                        );
                                    })}
                                </div>
                            </section>
                        </div>
                    ) : (
                        <section className={styles.emptyState} aria-live="polite">
                            <span className={styles.emptyIcon}><FiCloud aria-hidden="true" /></span>
                            <h2>Your forecast will appear here</h2>
                            <p>Enter your API key, then search for a city or use your device location.</p>
                        </section>
                    )}
                </section>
            </main>
        </div>
    );
};

export default WeatherDashboard;
