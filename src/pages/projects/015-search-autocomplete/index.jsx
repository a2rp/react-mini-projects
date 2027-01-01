import { useCallback, useEffect, useId, useRef, useState } from "react";
import {
    FiArrowRight,
    FiClock,
    FiSearch,
    FiStar,
    FiX,
} from "react-icons/fi";
import heroArtwork from "./images/recipe-discovery-hero.webp";
import ReactConcepts from "../../../components/reactConcepts";
import { searchRecipes } from "./searchApi";
import {
    useAutocompleteKeyboard,
    useClickOutside,
    useDebouncedValue,
} from "./hooks";
import styles from "./styles.module.css";

const SUGGESTED_SEARCHES = ["Pasta", "Chicken", "Salad", "Soup"];
const MIN_QUERY_LENGTH = 2;

const SearchAutocomplete = () => {
    const [query, setQuery] = useState("");
    const [recipes, setRecipes] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [activeIndex, setActiveIndex] = useState(-1);
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const debouncedQuery = useDebouncedValue(query, 350);
    const searchRef = useRef(null);
    const inputId = useId();
    const listboxId = useId();
    const suggestionsPanelId = useId();
    const trimmedQuery = query.trim();
    const isDebouncing =
        trimmedQuery.length >= MIN_QUERY_LENGTH &&
        trimmedQuery.toLowerCase() !== debouncedQuery.trim().toLowerCase();

    const closeSuggestions = useCallback(() => setIsOpen(false), []);

    useClickOutside(searchRef, closeSuggestions, isOpen);

    useEffect(() => {
        const searchTerm = debouncedQuery.trim();

        if (
            searchTerm.length < MIN_QUERY_LENGTH ||
            selectedRecipe ||
            query.trim().toLowerCase() !== searchTerm.toLowerCase()
        ) {
            setRecipes([]);
            setError("");
            setIsLoading(false);
            return undefined;
        }

        const controller = new AbortController();

        const loadRecipes = async () => {
            setIsLoading(true);
            setError("");

            try {
                const results = await searchRecipes(searchTerm, controller.signal);
                setRecipes(results);
                setActiveIndex(-1);
            } catch {
                if (!controller.signal.aborted) {
                    setRecipes([]);
                    setError("We could not load suggestions. Check your connection and try again.");
                }
            } finally {
                if (!controller.signal.aborted) setIsLoading(false);
            }
        };

        loadRecipes();
        return () => controller.abort();
    }, [debouncedQuery, query, selectedRecipe]);

    const selectRecipe = useCallback((recipe) => {
        if (!recipe) return;
        setSelectedRecipe(recipe);
        setQuery(recipe.name);
        setRecipes([]);
        setActiveIndex(-1);
        setIsOpen(false);
    }, []);

    const handleKeyDown = useAutocompleteKeyboard({
        options: recipes,
        activeIndex,
        setActiveIndex,
        onSelect: selectRecipe,
        onDismiss: closeSuggestions,
        enabled: isOpen,
    });

    const updateQuery = (value) => {
        setQuery(value);
        setSelectedRecipe(null);
        setActiveIndex(-1);
        setIsOpen(true);
    };

    const waitingForResults = isLoading || isDebouncing;

    return (
        <div className={styles.page}>
            <main className={styles.container}>
                <header className={styles.hero}>
                    <div className={styles.heroCopy}>
                        <p className={styles.eyebrow}><FiSearch /> MINI PROJECT 15 <span className={styles.heroDot} /> FIND YOUR NEXT FAVORITE</p>
                        <h1 className={styles.title}>A craving away from <span>your next recipe.</span></h1>
                        <p className={styles.intro}>Search naturally and follow live suggestions to a dish that fits the moment. Keyboard friendly, quick, and ready to explore.</p>
                        <a className={`${styles.heroAction} projectHeroButton`} href="#recipe-search">Start exploring <FiArrowRight /></a>
                        <div className={styles.heroProof}><span><FiClock /> Quick suggestions</span><span><FiStar /> Recipe ratings</span></div>
                    </div>
                    <div className={styles.heroVisual}><div className={styles.heroVisualTop}><span>RECIPE FINDER</span><span><i /> SEARCH READY</span></div><img className={styles.heroImage} src={heroArtwork} alt="An open cookbook with colorful ingredients and a magnifying glass" /><div className={styles.heroVisualNote}><span className={styles.heroCheck}><FiSearch /></span><span><strong>Follow the flavor</strong><small>Search and discover your next dish</small></span></div></div>
                </header>

                <ReactConcepts
                    summary="A custom debounce hook limits API requests while you type. A click-outside hook manages the suggestion panel, and keyboard controls let you navigate and select results accessibly."
                    concepts={["Custom hooks", "Debounced Axios requests", "ARIA combobox", "Keyboard navigation"]}
                />

                <section className={styles.searchCard} id="recipe-search" aria-labelledby="search-title">
                    <div className={styles.cardHeading}>
                        <span className={styles.cardIcon} aria-hidden="true"><FiSearch /></span>
                        <div>
                            <p className={styles.cardEyebrow}>RECIPE LOOKUP</p>
                            <h2 className={styles.cardTitle} id="search-title">What would you like to cook?</h2>
                        </div>
                    </div>

                    <div className={styles.searchArea} ref={searchRef}>
                        <label className={styles.searchLabel} htmlFor={inputId}>Search recipes</label>
                        <div className={styles.inputWrap}>
                            <FiSearch className={styles.inputIcon} aria-hidden="true" />
                            <input
                                className={styles.input}
                                id={inputId}
                                type="search"
                                role="combobox"
                                autoComplete="off"
                                aria-autocomplete="list"
                                aria-expanded={isOpen}
                                aria-controls={suggestionsPanelId}
                                aria-activedescendant={
                                    activeIndex >= 0 && recipes[activeIndex]
                                        ? `${listboxId}-option-${recipes[activeIndex].id}`
                                        : undefined
                                }
                                placeholder="Try pasta, chicken, or salad..."
                                value={query}
                                onChange={(event) => updateQuery(event.target.value)}
                                onFocus={() => setIsOpen(true)}
                                onKeyDown={handleKeyDown}
                            />
                            {query && (
                                <button
                                    className={styles.clearButton}
                                    type="button"
                                    aria-label="Clear recipe search"
                                    onClick={() => updateQuery("")}
                                >
                                    <FiX aria-hidden="true" />
                                </button>
                            )}
                        </div>
                        <p className={styles.searchHint}>
                            Type at least {MIN_QUERY_LENGTH} characters. Suggestions update as you type.
                        </p>

                        {isOpen && (
                            <div className={styles.suggestionsPanel} id={suggestionsPanelId}>
                                <div className={styles.suggestionsHeader}>
                                    <span>{trimmedQuery.length >= MIN_QUERY_LENGTH ? "SUGGESTIONS" : "QUICK SEARCHES"}</span>
                                    {recipes.length > 0 && <span>{recipes.length} results</span>}
                                </div>

                                {trimmedQuery.length < MIN_QUERY_LENGTH ? (
                                    <div className={styles.quickSearches}>
                                        {SUGGESTED_SEARCHES.map((term) => (
                                            <button
                                                className={styles.searchChip}
                                                key={term}
                                                type="button"
                                                onClick={() => updateQuery(term)}
                                            >
                                                {term}
                                            </button>
                                        ))}
                                    </div>
                                ) : waitingForResults ? (
                                    <div className={styles.status} role="status">
                                        <span className={styles.spinner} aria-hidden="true" />
                                        <span>Searching recipes...</span>
                                    </div>
                                ) : error ? (
                                    <p className={styles.statusMessage} role="alert">{error}</p>
                                ) : recipes.length ? (
                                    <ul className={styles.suggestionList} id={listboxId} role="listbox" aria-label="Recipe suggestions">
                                        {recipes.map((recipe, index) => (
                                            <li key={recipe.id} role="presentation">
                                                <button
                                                    className={styles.suggestion}
                                                    id={`${listboxId}-option-${recipe.id}`}
                                                    type="button"
                                                    role="option"
                                                    aria-selected={activeIndex === index}
                                                    data-active={activeIndex === index}
                                                    onMouseEnter={() => setActiveIndex(index)}
                                                    onMouseDown={(event) => event.preventDefault()}
                                                    onClick={() => selectRecipe(recipe)}
                                                >
                                                    <img className={styles.suggestionImage} src={recipe.image} alt="" loading="lazy" />
                                                    <span className={styles.suggestionCopy}>
                                                        <strong>{recipe.name}</strong>
                                                        <span>{recipe.cuisine} - {recipe.difficulty}</span>
                                                    </span>
                                                    <span className={styles.suggestionMeta}>
                                                        <FiStar aria-hidden="true" /> {recipe.rating?.toFixed(1)}
                                                    </span>
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className={styles.statusMessage}>No recipes found for "{trimmedQuery}". Try a different search.</p>
                                )}

                                {recipes.length > 0 && (
                                    <p className={styles.keyboardHint}>
                                        <kbd>Ã¢â€ â€œ</kbd><kbd>Ã¢â€ â€˜</kbd><span>Move</span>
                                        <kbd>Enter</kbd><span>Select</span>
                                        <kbd>Esc</kbd><span>Close</span>
                                    </p>
                                )}
                            </div>
                        )}
                    </div>
                </section>

                {selectedRecipe ? (
                    <section className={styles.selectedCard} aria-live="polite" aria-labelledby="selected-title">
                        <img className={styles.recipeImage} src={selectedRecipe.image} alt={selectedRecipe.name} />
                        <div className={styles.recipeDetails}>
                            <p className={styles.cardEyebrow}>SELECTED RECIPE</p>
                            <h2 className={styles.recipeTitle} id="selected-title">{selectedRecipe.name}</h2>
                            <p className={styles.recipeDescription}>
                                {selectedRecipe.cuisine} cuisine - {selectedRecipe.difficulty} - {selectedRecipe.mealType?.join(", ")}
                            </p>
                            <div className={styles.recipeStats}>
                                <span><FiClock aria-hidden="true" /> {selectedRecipe.prepTimeMinutes + selectedRecipe.cookTimeMinutes} min</span>
                                <span><FiStar aria-hidden="true" /> {selectedRecipe.rating?.toFixed(1)} rating</span>
                                <span>{selectedRecipe.servings} servings</span>
                            </div>
                        </div>
                    </section>
                ) : (
                    <section className={styles.tipCard} aria-label="Search tips">
                        <p className={styles.cardEyebrow}>HOW IT WORKS</p>
                        <h2>Suggestions that keep up with you</h2>
                        <p>
                            Pause briefly while typing to let the debounced request run. Use Up and Down
                            Arrow to browse, Enter to choose, and Escape or an outside click to close.
                        </p>
                    </section>
                )}
            </main>
        </div>
    );
};

export default SearchAutocomplete;