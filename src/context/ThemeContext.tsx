"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Theme = "orden" | "signal" | "sherwood";

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
    isHacking: boolean;
    triggerHack: () => void;
    onHackComplete: () => void;
    isRevealing: boolean;
    triggerReveal: () => void;
    onRevealComplete: () => void;
    showSocialCredit: boolean;
    setShowSocialCredit: (show: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [theme, setTheme] = useState<Theme>("orden");
    const [isHacking, setIsHacking] = useState(false);
    const [isRevealing, setIsRevealing] = useState(false);
    const [showSocialCredit, setShowSocialCredit] = useState(false);

    // Optional: Persist theme or check system preference, but requirement says default is "orden"

    const toggleTheme = () => {
        // Simple cycle for debug purposes
        setTheme((prev) => {
            if (prev === "orden") return "signal";
            if (prev === "signal") return "sherwood";
            return "orden";
        });
    };

    useEffect(() => {
        const root = document.documentElement;
        // Remove all theme classes first
        root.classList.remove("orden-theme", "signal-theme", "sherwood-theme");

        // Add current theme class
        root.classList.add(`${theme}-theme`);

        // Optional: Set data attribute for cleaner CSS selectors
        root.setAttribute("data-theme", theme);

    }, [theme]);

    // Also play sound effect here when theme changes? (Optional)

    const triggerHack = () => {
        if (!isHacking) setIsHacking(true);
    };

    const onHackComplete = () => {
        setIsHacking(false);
    };

    const triggerReveal = () => {
        if (!isRevealing) setIsRevealing(true);
    };

    const onRevealComplete = () => {
        setIsRevealing(false);
        setTheme("sherwood");
    };

    return (
        <ThemeContext.Provider value={{
            theme,
            setTheme,
            toggleTheme,
            isHacking,
            triggerHack,
            onHackComplete,
            isRevealing,
            triggerReveal,
            onRevealComplete,
            showSocialCredit,
            setShowSocialCredit
        }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
}
