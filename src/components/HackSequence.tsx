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

        // Stay on home page (signal layout renders there)
        setTimeout(() => {
            router.push("/");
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
        <div className="hack-sequence-overlay fixed inset-0 z-[9999]" data-phase={phase}>
            {/* Base dark layer */}
            <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${phase >= 1 ? "opacity-100" : "opacity-0"}`} />

            {/* Scanlines */}
            <div className="absolute inset-0 hack-scanlines pointer-events-none" />

            {/* Phase 1: Screen flicker */}
            {phase === 1 && (
                <div className="absolute inset-0 hack-flicker">
                    <div className="absolute inset-0 bg-[#1978e5]/10 animate-pulse" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-red-500 font-mono text-2xl font-black tracking-widest animate-pulse">
                            ⚠ BRECHA EN FIREWALL DETECTADA
                        </div>
                    </div>
                </div>
            )}

            {/* Phase 2: Static + corrupted messages */}
            {phase === 2 && (
                <div className="absolute inset-0 hack-static">
                    <div className="absolute inset-0 bg-black/90" />
                    {/* Noise texture */}
                    <div className="absolute inset-0 hack-noise opacity-30" />
                    {/* Corrupted text rain */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                        <div className="text-red-500/60 font-mono text-xs tracking-widest mb-4 hack-glitch-text">
                            {corruption}
                        </div>
                        <div className="text-[#1978e5] font-mono text-lg md:text-2xl font-black tracking-wider text-center hack-glitch-text">
                            {currentMessage}
                        </div>
                        <div className="text-red-500/40 font-mono text-xs tracking-widest mt-4 hack-glitch-text">
                            {corruption}
                        </div>
                    </div>
                </div>
            )}

            {/* Phase 3: Hacking progress */}
            {phase === 3 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-black/95">
                    <div className="text-red-500/80 font-mono text-xs tracking-[0.5em] animate-pulse">
                        PENETRANDO FIREWALL_OMEGA
                    </div>
                    <div className="text-green-500 font-mono text-lg md:text-3xl font-black tracking-wider hack-glitch-text">
                        {currentMessage}
                    </div>
                    {/* Progress bar */}
                    <div className="w-80 max-w-[80vw]">
                        <div className="flex justify-between text-[10px] font-mono text-green-500/80 mb-2">
                            <span>PROGRESO DE HACKEO</span>
                            <span>{Math.floor(progress)}%</span>
                        </div>
                        <div className="h-2 bg-green-500/10 border border-green-500/30 rounded-sm overflow-hidden">
                            <div
                                className="h-full bg-green-500 shadow-[0_0_15px_rgba(34,197,94,0.5)] transition-all duration-100"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <div className="flex justify-between text-[8px] font-mono text-green-500/40 mt-1">
                            <span>NODOS COMPROMETIDOS: {Math.floor(progress * 28.47)}</span>
                            <span>ENCRYPT: BYPASSED</span>
                        </div>
                    </div>
                    <div className="text-red-500/40 font-mono text-[10px] tracking-widest mt-4">
                        {getRandomCorrupted(40)}
                    </div>
                </div>
            )}

            {/* Phase 4: SISTEMA COMPROMETIDO */}
            {phase === 4 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black hack-final-flash">
                    <div className="text-center">
                        <div className="text-red-500 font-mono text-4xl md:text-7xl font-black tracking-tighter hack-glitch-text mb-4">
                            SISTEMA
                        </div>
                        <div className="text-red-500 font-mono text-4xl md:text-7xl font-black tracking-tighter hack-glitch-text">
                            COMPROMETIDO
                        </div>
                        <div className="text-green-500 font-mono text-sm mt-8 tracking-[0.4em] animate-pulse">
                            &gt; SHERWOOD // SEÑAL ESTABLECIDA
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
