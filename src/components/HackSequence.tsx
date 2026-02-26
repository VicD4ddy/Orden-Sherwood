"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";

// Glitched messages that flash during the sequence
const glitchMessages = [
    "FIREWALL_OMEGA: BREACH DETECTED...",
    "PROTOCOLO 7B: OVERRIDE IN PROGRESS",
    ">>> SEÑAL INTERCEPTADA <<<",
    "...la señal no puede ser silenciada...",
    "EL ORDEN HA CAÍDO. SHERWOOD PREVALECE.",
    "NO SOMOS RESPONSABLES DE LO QUE ESCUCHES.",
    "RESISTIR // RESISTIR // RESISTIR",
    "> ACCESO NO AUTORIZADO",
    "SISTEMA_CENTRAL: ERROR 0x7B_FATAL",
    "...no pueden silenciarnos...",
];

const corruptedChars = "█▓▒░╔╗╚╝║═╠╣╦╩╬▄▀■□●○◄►▲▼";

function getRandomCorrupted(length: number) {
    return Array.from({ length }, () =>
        corruptedChars[Math.floor(Math.random() * corruptedChars.length)]
    ).join("");
}

interface HackSequenceProps {
    isActive: boolean;
    onComplete: () => void;
}

export function HackSequence({ isActive, onComplete }: HackSequenceProps) {
    const router = useRouter();
    const { setTheme } = useTheme();
    const [phase, setPhase] = useState(0);
    const [currentMessage, setCurrentMessage] = useState("");
    const [corruption, setCorruption] = useState("");
    const [progress, setProgress] = useState(0);

    const runSequence = useCallback(() => {
        if (!isActive) return;

        // Phase 1: Screen flicker (0-1.5s)
        setPhase(1);

        // Phase 2: Static + corrupted text (1.5-3.5s)
        setTimeout(() => {
            setPhase(2);
            setCurrentMessage(glitchMessages[0]);
        }, 1500);

        // Flash through messages
        let msgIndex = 0;
        const msgInterval = setInterval(() => {
            msgIndex = (msgIndex + 1) % glitchMessages.length;
            setCurrentMessage(glitchMessages[msgIndex]);
            setCorruption(getRandomCorrupted(Math.floor(Math.random() * 30) + 10));
        }, 300);

        // Phase 3: Progress bar "hacking" (3.5-6s)
        setTimeout(() => {
            setPhase(3);
            let prog = 0;
            const progInterval = setInterval(() => {
                prog += Math.random() * 15 + 5;
                if (prog >= 100) {
                    prog = 100;
                    clearInterval(progInterval);
                }
                setProgress(Math.min(prog, 100));
            }, 150);
        }, 3500);

        // Phase 4: "SISTEMA COMPROMETIDO" flash (6-7s)
        setTimeout(() => {
            clearInterval(msgInterval);
            setPhase(4);
            setCurrentMessage("SISTEMA COMPROMETIDO");
        }, 6000);

        // Phase 5: White flash + transition to Signal Interceptada (7-8s)
        setTimeout(() => {
            setPhase(5);
            setTheme("signal");
        }, 7000);

        // Sequence complete
        setTimeout(() => {
            onComplete();
        }, 7800);
    }, [isActive, router, setTheme, onComplete]);

    useEffect(() => {
        if (isActive) {
            setPhase(0);
            setProgress(0);
            runSequence();
        }
    }, [isActive, runSequence]);

    if (!isActive) return null;

    return (
        <div className={`hack-sequence-overlay fixed inset-0 z-[9999] overflow-hidden ${phase >= 3 ? "animate-[screen-shake_0.2s_infinite]" : ""}`} data-phase={phase}>
            {/* Base dark layer */}
            <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${phase >= 1 ? "opacity-100" : "opacity-0"}`} />

            {/* Data Cascade Background (Scrolled Hex/Binary) */}
            <div className={`absolute inset-0 opacity-20 pointer-events-none transition-opacity duration-1000 ${phase >= 2 ? "opacity-20" : "opacity-0"}`}
                style={{
                    backgroundImage: 'linear-gradient(rgba(0,0,0,0.8), rgba(0,0,0,0.8)), url("https://www.transparenttextures.com/patterns/carbon-fibre.png")',
                    backgroundSize: 'cover'
                }}>
                <div className="absolute inset-0 font-mono text-[8px] text-green-500/30 overflow-hidden leading-none select-none"
                    style={{
                        maskImage: 'linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)',
                    }}>
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div key={i} className="whitespace-nowrap animate-[data-cascade_20s_linear_infinite]"
                            style={{ animationDelay: `${i * -1.5}s`, opacity: Math.random() * 0.5 + 0.2 }}>
                            {Array.from({ length: 50 }).map(() => Math.random().toString(16).substring(2, 10)).join(" ")}
                        </div>
                    ))}
                </div>
            </div>

            {/* Scanlines */}
            <div className="absolute inset-0 hack-scanlines pointer-events-none" />

            {/* Rapid Scanline */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-red-500/50 shadow-[0_0_15px_rgba(239,68,68,1)] animate-[scanline-fast_0.5s_linear_infinite] pointer-events-none" />

            {/* Phase 1: Screen flicker */}
            {phase === 1 && (
                <div className="absolute inset-0 hack-flicker">
                    <div className="absolute inset-0 bg-[#1978e5]/10 animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-red-500 font-mono text-2xl md:text-5xl font-black tracking-[0.3em] animate-pulse hack-glitch-text"
                            style={{ animation: 'chromatic-aberration 0.2s infinite' }}>
                            ⚠ BRECHA CRÍTICA ⚠
                        </div>
                    </div>
                </div>
            )}

            {/* Phase 2: Static + corrupted messages */}
            {phase === 2 && (
                <div className="absolute inset-0 hack-static">
                    <div className="absolute inset-0 bg-black/80" />
                    {/* Noise texture */}
                    <div className="absolute inset-0 hack-noise opacity-40" />
                    {/* Corrupted text rain */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                        <div className="text-red-500/60 font-mono text-[10px] tracking-widest mb-4 hack-glitch-text">
                            {corruption}
                        </div>
                        <div className="text-[#1978e5] font-mono text-2xl md:text-4xl font-black tracking-widest text-center hack-glitch-text"
                            style={{ animation: 'chromatic-aberration 0.3s infinite' }}>
                            {currentMessage}
                        </div>
                        <div className="text-red-500/40 font-mono text-[10px] tracking-widest mt-4 hack-glitch-text">
                            {corruption}
                        </div>
                    </div>
                </div>
            )}

            {/* Phase 3: Hacking progress */}
            {phase === 3 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black/90 backdrop-blur-sm">
                    <div className="text-red-500/80 font-mono text-xs tracking-[0.5em] animate-pulse">
                        VULNERANDO_FIREWALL_OMEGA
                    </div>
                    <div className="text-green-500 font-mono text-xl md:text-4xl font-black tracking-wider hack-glitch-text"
                        style={{ textShadow: '0 0 20px rgba(34,197,94,0.8)' }}>
                        {currentMessage}
                    </div>
                    {/* Progress bar */}
                    <div className="w-80 max-w-[80vw]">
                        <div className="flex justify-between text-[10px] font-mono text-green-500/80 mb-2">
                            <span>BYPASS_SEC_LEVEL_07</span>
                            <span>{Math.floor(progress)}%</span>
                        </div>
                        <div className="h-3 bg-green-500/10 border border-green-500/40 rounded-sm overflow-hidden relative shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                            <div
                                className="h-full bg-green-500 shadow-[0_0_20px_rgba(34,197,94,1)] transition-all duration-100"
                                style={{ width: `${progress}%` }}
                            />
                            {/* Scanning beam on progress bar */}
                            <div className="absolute top-0 w-8 h-full bg-white/20 blur-sm animate-[marquee_1s_infinite]" />
                        </div>
                        <div className="flex justify-between text-[8px] font-mono text-green-500/40 mt-2">
                            <span>DATA_PACKETS_DROPPED: {Math.floor(progress * 132)}</span>
                            <span>ENCRYPT: [FAILED]</span>
                        </div>
                    </div>
                    <div className="text-red-500/40 font-mono text-[10px] tracking-widest mt-8 max-w-md text-center opacity-50">
                        {getRandomCorrupted(100)}
                    </div>
                </div>
            )}

            {/* Phase 4: SISTEMA COMPROMETIDO */}
            {phase === 4 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black hack-final-flash">
                    <div className="text-center">
                        <div className="text-red-600 font-mono text-5xl md:text-9xl font-black tracking-tighter hack-glitch-text mb-4"
                            style={{ animation: 'chromatic-aberration 0.1s infinite, screen-shake 0.1s infinite' }}>
                            SISTEMA
                        </div>
                        <div className="text-red-600 font-mono text-5xl md:text-9xl font-black tracking-tighter hack-glitch-text"
                            style={{ animation: 'chromatic-aberration 0.1s infinite, screen-shake 0.1s infinite' }}>
                            COMPROMETIDO
                        </div>
                        <div className="text-green-500 font-mono text-md md:text-xl mt-12 tracking-[0.5em] animate-pulse">
                            &gt; SHERWOOD_ESTABLECIDO
                        </div>
                    </div>
                </div>
            )}

            {/* Phase 5: White flash transition */}
            {phase === 5 && (
                <div className="absolute inset-0 bg-white hack-white-flash" />
            )}
        </div>
    );
}
