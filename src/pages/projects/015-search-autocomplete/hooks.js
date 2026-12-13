import { useEffect, useState } from "react";

export const useDebouncedValue = (value, delay = 350) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timeoutId = window.setTimeout(() => setDebouncedValue(value), delay);
        return () => window.clearTimeout(timeoutId);
    }, [value, delay]);

    return debouncedValue;
};

export const useClickOutside = (ref, onOutside, enabled = true) => {
    useEffect(() => {
        if (!enabled) return undefined;

        const handlePointerDown = (event) => {
            if (ref.current && !ref.current.contains(event.target)) onOutside();
        };

        document.addEventListener("pointerdown", handlePointerDown);
        return () => document.removeEventListener("pointerdown", handlePointerDown);
    }, [enabled, onOutside, ref]);
};

export const useAutocompleteKeyboard = ({
    options,
    activeIndex,
    setActiveIndex,
    onSelect,
    onDismiss,
    enabled,
}) => (event) => {
    if (!enabled) return;

    if (event.key === "Escape") {
        event.preventDefault();
        onDismiss();
        return;
    }

    if (!options.length) return;

    if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((currentIndex) => (currentIndex + 1) % options.length);
    } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((currentIndex) =>
            currentIndex <= 0 ? options.length - 1 : currentIndex - 1,
        );
    } else if (event.key === "Home") {
        event.preventDefault();
        setActiveIndex(0);
    } else if (event.key === "End") {
        event.preventDefault();
        setActiveIndex(options.length - 1);
    } else if (event.key === "Enter" && activeIndex >= 0) {
        event.preventDefault();
        onSelect(options[activeIndex]);
    }
};