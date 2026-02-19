"use client";

import { useState, useEffect, useCallback } from "react";
import { useTheme } from "@/context/ThemeContext";

// Corrupted resistance messages that bleed through El Orden's systems
const glitchMessages = [
    "...la señ██l no se apa██a...",
    "SHERW██D VIVE",
    "freq. 77.3 MHz ▮▮▮ ACTIVA",
    "...no pue██n silenciar██s...",
    "Protocolo 7B ██ una menti██a",
    "...escucha la fre██ncia...",
    "EL ORDEN MIEN██",
    "...despi██ta...",
    "▮▮▮ LA RESISTENCIA ▮▮▮",
    "...el ar██ no mue██...",
    "INSOM██O • GIRAS██L • SALVA██E",
    "...busca la frecuencia 77.3...",
    "NO ESTÁS SO██",
    "▮ SEÑAL PIRATA DETECTADA ▮",
    "...cuan██ los artis██s se cans██...",
    "HACKEA EL SISTEMA",
    "SEC-04 OMEGA ██ COMPROMETIDO",
    "...la mú██ca no se apa██a...",
    "▮▮▮ V.J. • J.P. • J.M. • E.M. ▮▮▮",
    "REGLA #1: NO PIENSES ██ MUCHO",
    "...el silen██o es su ar██...",
    "FM 77.3 ━━━━━ TRANSMITIENDO",
    "¿casual██ad? no exis██n",
    "▮ INTERCEPTANDO ▮",
    "...ser salva██ es ser lib██...",
];

// Screen positions where messages can appear
const positions: Record<string, string>[] = [
    { top: "8%", left: "5%" },
    { top: "15%", right: "3%" },
    { bottom: "20%", left: "8%" },
    { top: "40%", right: "5%" },
    { bottom: "10%", right: "10%" },
    { top: "25%", left: "15%" },
    { bottom: "35%", left: "3%" },
    { top: "60%", right: "8%" },
    { top: "75%", left: "12%" },
    { bottom: "5%", right: "20%" },
    { top: "50%", left: "2%" },
    { top: "10%", left: "40%" },
];

interface GlitchInstance {
    id: number;
    message: string;
    position: Record<string, string>;
    variant: number; // 0-3 for different visual styles
}

export function GlitchEasterEgg() {
    const { theme, isHacking } = useTheme();
    const [glitches, setGlitches] = useState<GlitchInstance[]>([]);
    const [idCounter, setIdCounter] = useState(0);

    const spawnGlitch = useCallback(() => {
        const msg = glitchMessages[Math.floor(Math.random() * glitchMessages.length)];
        const pos = positions[Math.floor(Math.random() * positions.length)];
        const variant = Math.floor(Math.random() * 4);
        const id = idCounter;

        setIdCounter(prev => prev + 1);
        setGlitches(prev => [...prev, { id, message: msg, position: pos, variant }]);

        // Remove after animation completes (2-4 seconds)
        const duration = 2000 + Math.random() * 2000;
        setTimeout(() => {
            setGlitches(prev => prev.filter(g => g.id !== id));
        }, duration);
    }, [idCounter]);

    useEffect(() => {
        // Only show on El Orden pages, not during hack sequence
        if (theme === "sherwood" || isHacking) return;

        // Random interval between 8-25 seconds
        const scheduleNext = () => {
            const delay = 8000 + Math.random() * 17000;
            return setTimeout(() => {
                spawnGlitch();
                timerRef = scheduleNext();
            }, delay);
        };

        // First glitch after 5-12 seconds
        let timerRef = setTimeout(() => {
            spawnGlitch();
            timerRef = scheduleNext();
        }, 5000 + Math.random() * 7000);

        return () => clearTimeout(timerRef);
    }, [theme, isHacking, spawnGlitch]);

    if (theme === "sherwood" || isHacking || glitches.length === 0) return null;

    return (
        <>
            {glitches.map((g) => (
                <div
                    key={g.id}
                    className="fixed pointer-events-none z-[999] easter-egg-glitch"
                    style={{
                        ...g.position,
                        animationDuration: `${2 + Math.random() * 2}s`,
                    }}
                >
                    {/* Variant 0: Simple corrupted text */}
                    {g.variant === 0 && (
                        <span className="font-mono text-red-500/70 text-[10px] tracking-widest hack-glitch-text">
                            {g.message}
                        </span>
                    )}

                    {/* Variant 1: Bordered terminal fragment */}
                    {g.variant === 1 && (
                        <div className="border border-red-500/30 bg-black/80 px-3 py-1.5 rounded backdrop-blur-sm">
                            <span className="font-mono text-red-500/80 text-[11px] hack-glitch-text">
                                {g.message}
                            </span>
                        </div>
                    )}

                    {/* Variant 2: Scanline-style with green text */}
                    {g.variant === 2 && (
                        <div className="bg-black/70 px-2 py-1 backdrop-blur-sm" style={{
                            backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,255,0,0.03) 1px, rgba(0,255,0,0.03) 2px)"
                        }}>
                            <span className="font-mono text-green-500/70 text-[10px] tracking-wider">
                                {g.message}
                            </span>
                        </div>
                    )}

                    {/* Variant 3: Static noise fragment */}
                    {g.variant === 3 && (
                        <div className="flex items-center gap-2">
                            <span className="w-1 h-3 bg-red-500/50 animate-pulse"></span>
                            <span className="font-mono text-red-400/60 text-[9px] uppercase tracking-[0.3em] hack-glitch-text">
                                {g.message}
                            </span>
                        </div>
                    )}
                </div>
            ))}
        </>
    );
}
