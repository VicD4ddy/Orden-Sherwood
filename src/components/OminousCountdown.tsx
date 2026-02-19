"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

// Calculate countdown target: always 72 hours from session start
function getTargetTime(): number {
    if (typeof window === "undefined") return Date.now() + 72 * 60 * 60 * 1000;
    const stored = sessionStorage.getItem("protocolo-final-target");
    if (stored) return parseInt(stored, 10);
    const target = Date.now() + 72 * 60 * 60 * 1000;
    sessionStorage.setItem("protocolo-final-target", target.toString());
    return target;
}

interface TimeLeft {
    hours: string;
    minutes: string;
    seconds: string;
    centis: string;
    totalSeconds: number;
}

function calcTimeLeft(target: number): TimeLeft {
    const diff = Math.max(0, target - Date.now());
    const totalSeconds = Math.floor(diff / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    const centis = Math.floor((diff % 1000) / 10);
    return {
        hours: hours.toString().padStart(2, "0"),
        minutes: minutes.toString().padStart(2, "0"),
        seconds: seconds.toString().padStart(2, "0"),
        centis: centis.toString().padStart(2, "0"),
        totalSeconds,
    };
}

export function OminousCountdown() {
    const { theme, isHacking } = useTheme();
    const [target, setTarget] = useState<number>(0);
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({
        hours: "72", minutes: "00", seconds: "00", centis: "00", totalSeconds: 259200,
    });
    const [pulse, setPulse] = useState(false);

    useEffect(() => {
        setTarget(getTargetTime());
    }, []);

    useEffect(() => {
        if (!target) return;
        const interval = setInterval(() => {
            const tl = calcTimeLeft(target);
            setTimeLeft(tl);
            // Pulse effect every 10 seconds
            if (tl.totalSeconds % 10 === 0) {
                setPulse(true);
                setTimeout(() => setPulse(false), 500);
            }
        }, 50);
        return () => clearInterval(interval);
    }, [target]);

    if (theme === "sherwood" || isHacking) return null;

    // Urgency level based on remaining time
    const urgency = timeLeft.totalSeconds < 3600 ? "critical" : timeLeft.totalSeconds < 21600 ? "warning" : "normal";

    return (
        <section className="mt-16 px-4">
            <div
                className={`relative rounded-lg border overflow-hidden transition-all duration-500 ${urgency === "critical"
                        ? "border-red-500/50 bg-red-500/5"
                        : urgency === "warning"
                            ? "border-yellow-500/30 bg-yellow-500/5"
                            : "border-white/10 bg-white/[0.02]"
                    } ${pulse ? "shadow-[0_0_30px_rgba(220,38,38,0.15)]" : ""}`}
            >
                {/* Scanline overlay */}
                <div
                    className="absolute inset-0 pointer-events-none opacity-10"
                    style={{
                        backgroundImage:
                            "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(255,255,255,0.03) 1px, rgba(255,255,255,0.03) 2px)",
                    }}
                ></div>

                <div className="relative p-6 md:p-8">
                    {/* Header row */}
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${urgency === "critical" ? "bg-red-500 animate-ping" : "bg-red-500 animate-pulse"
                                }`}></div>
                            <span className="font-mono text-[10px] text-red-500/80 tracking-[0.4em] uppercase font-bold">
                                Protocolo Final
                            </span>
                        </div>
                        <span className="font-mono text-[9px] text-white/20 tracking-wider hidden md:block">
                            DECRETO 99-Z · CLASIFICADO · NIVEL OMEGA
                        </span>
                    </div>

                    {/* Countdown digits */}
                    <div className="flex items-center justify-center gap-2 md:gap-4">
                        {/* Hours */}
                        <div className="text-center">
                            <div className={`font-mono text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter transition-colors ${urgency === "critical" ? "text-red-500" : "text-white"
                                }`}>
                                {timeLeft.hours}
                            </div>
                            <span className="font-mono text-[8px] text-white/25 tracking-[0.3em] uppercase">Horas</span>
                        </div>

                        <span className={`font-mono text-3xl md:text-5xl font-black ${urgency === "critical" ? "text-red-500/60 animate-pulse" : "text-white/20"
                            }`}>:</span>

                        {/* Minutes */}
                        <div className="text-center">
                            <div className={`font-mono text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter transition-colors ${urgency === "critical" ? "text-red-500" : "text-white"
                                }`}>
                                {timeLeft.minutes}
                            </div>
                            <span className="font-mono text-[8px] text-white/25 tracking-[0.3em] uppercase">Min</span>
                        </div>

                        <span className={`font-mono text-3xl md:text-5xl font-black ${urgency === "critical" ? "text-red-500/60 animate-pulse" : "text-white/20"
                            }`}>:</span>

                        {/* Seconds */}
                        <div className="text-center">
                            <div className={`font-mono text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter transition-colors ${urgency === "critical" ? "text-red-500" : "text-white"
                                }`}>
                                {timeLeft.seconds}
                            </div>
                            <span className="font-mono text-[8px] text-white/25 tracking-[0.3em] uppercase">Seg</span>
                        </div>

                        {/* Centiseconds */}
                        <span className="font-mono text-xl md:text-3xl text-white/10 font-bold self-start mt-2">
                            .{timeLeft.centis}
                        </span>
                    </div>

                    {/* Bottom message */}
                    <div className="mt-6 flex flex-col md:flex-row items-center justify-between gap-3">
                        <p className={`font-mono text-[10px] tracking-[0.2em] uppercase ${urgency === "critical"
                                ? "text-red-500/80 animate-pulse"
                                : "text-white/25"
                            }`}>
                            {urgency === "critical"
                                ? "⚠ EJECUCIÓN INMINENTE — PREPÁRESE PARA EL SILENCIO TOTAL"
                                : "Tiempo restante para la activación del Protocolo Final"
                            }
                        </p>
                        <div className="flex items-center gap-4">
                            <span className="font-mono text-[8px] text-white/15 tracking-wider">
                                EO-OMEGA-{Math.floor(timeLeft.totalSeconds).toString(16).toUpperCase().slice(0, 6)}
                            </span>
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <div
                                        key={i}
                                        className={`w-1 h-3 rounded-sm transition-colors ${i < (5 - Math.floor(timeLeft.totalSeconds / (72 * 720)))
                                                ? urgency === "critical" ? "bg-red-500" : "bg-[#1978e5]/50"
                                                : "bg-white/10"
                                            }`}
                                    ></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
