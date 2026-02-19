"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

export function SignalStatic() {
    const { theme } = useTheme();
    const [isVisible, setIsVisible] = useState(false);
    const [style, setStyle] = useState({});

    useEffect(() => {
        if (theme !== "signal") {
            setIsVisible(false);
            return;
        }

        const triggerStatic = () => {
            // Randomize appearance
            const duration = Math.random() * 80 + 20; // 20ms to 100ms
            const delay = Math.random() * 5000 + 2000; // 2s to 7s between bursts

            setIsVisible(true);
            setStyle({
                opacity: Math.random() * 0.15 + 0.05,
                transform: `scale(${1 + Math.random() * 0.05}) translate(${(Math.random() - 0.5) * 5}px, ${(Math.random() - 0.5) * 5}px)`,
                mixBlendMode: Math.random() > 0.5 ? 'overlay' : 'screen',
            });

            setTimeout(() => {
                setIsVisible(false);
                setTimeout(triggerStatic, delay);
            }, duration);
        };

        const timeout = setTimeout(triggerStatic, 1000);
        return () => clearTimeout(timeout);
    }, [theme]);

    if (!isVisible) return null;

    return (
        <div
            className="fixed inset-0 z-[999] pointer-events-none overflow-hidden"
            style={style}
        >
            {/* Visual Static Pattern */}
            <div
                className="absolute inset-0"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
                    backgroundSize: '150px 150px',
                    filter: 'contrast(150%) brightness(1000%) invert(100%) sepia(100%) saturate(500%) hue-rotate(320deg)'
                }}
            />
        </div>
    );
}
