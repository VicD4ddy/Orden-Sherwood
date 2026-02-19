"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

export function GlitchedCursor() {
    const { theme } = useTheme();
    const [position, setPosition] = useState({ x: -100, y: -100 });
    const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([]);

    useEffect(() => {
        if (theme !== "signal") return;

        const handleMouseMove = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY });

            // Add to trail with unique random factor to avoid key collision
            const newId = Date.now() + Math.random();
            setTrail(prev => [{ x: e.clientX, y: e.clientY, id: newId }, ...prev].slice(0, 5));
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [theme]);

    if (theme !== "signal") return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-[10001]">
            <div
                className="absolute w-4 h-4 bg-red-600 rounded-full mix-blend-screen shadow-[0_0_15px_#ef4444] animate-pulse"
                style={{
                    left: position.x,
                    top: position.y,
                    transform: "translate(-50%, -50%)"
                }}
            />
            {trail.map((p, i) => (
                <div
                    key={p.id}
                    className="glitch-cursor-trail"
                    style={{
                        left: p.x,
                        top: p.y,
                        transform: "translate(-50%, -50%)",
                        opacity: (5 - i) / 10,
                        backgroundColor: i % 2 === 0 ? "#dc2626" : "#4ade80",
                        width: 20 - i * 3,
                        height: 20 - i * 3,
                    }}
                />
            ))}
        </div>
    );
}
