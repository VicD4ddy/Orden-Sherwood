"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

// Boot sequence lines — typed out one by one
const bootLines = [
    { text: "INICIALIZANDO SISTEMA...", delay: 0 },
    { text: "CARGANDO PROTOCOLOS DE VIGILANCIA...", delay: 400 },
    { text: "MÓDULO FACIAL.............. [OK]", delay: 800 },
    { text: "MÓDULO AUDIO............... [OK]", delay: 1100 },
    { text: "RED DE CÁMARAS............. [OK]", delay: 1400 },
    { text: "ENCRIPTACIÓN AES-256....... [OK]", delay: 1650 },
    { text: "VERIFICANDO IDENTIDAD CIUDADANA...", delay: 1900, color: "yellow" },
    { text: "ACCESO CONCEDIDO. BIENVENIDO, CIUDADANO.", delay: 2400, color: "green" },
    { text: "", delay: 2800 },
    { text: "═══════════════════════════════════════════", delay: 2900 },
    { text: "  EL ORDEN ES PAZ. TU CUMPLIMIENTO", delay: 3100, color: "blue" },
    { text: "  GARANTIZA NUESTRA ESTABILIDAD.", delay: 3300, color: "blue" },
    { text: "═══════════════════════════════════════════", delay: 3500 },
];

export function PropagandaLoader() {
    const { theme } = useTheme();
    const [visible, setVisible] = useState(true);
    const [visibleLines, setVisibleLines] = useState(0);
    const [progress, setProgress] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);

    // Only show once per session
    useEffect(() => {
        if (typeof window === "undefined") return;
        const hasLoaded = sessionStorage.getItem("orden-booted");
        if (hasLoaded) {
            setVisible(false);
            return;
        }

        // Show boot lines sequentially
        bootLines.forEach((line, i) => {
            setTimeout(() => {
                setVisibleLines(i + 1);
                setProgress(Math.min(100, ((i + 1) / bootLines.length) * 100));
            }, line.delay);
        });

        // Start fade out
        setTimeout(() => {
            setFadeOut(true);
        }, 4200);

        // Remove and mark as loaded
        setTimeout(() => {
            setVisible(false);
            sessionStorage.setItem("orden-booted", "true");
        }, 4800);
    }, []);

    if (!visible || theme === "sherwood") return null;

    return (
        <div
            className={`fixed inset-0 z-[9999] bg-[#0a0e14] flex flex-col items-center justify-center transition-opacity duration-500 ${fadeOut ? "opacity-0" : "opacity-100"
                }`}
        >
            {/* Scanline effect */}
            <div
                className="absolute inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,0,0,0.3) 1px, rgba(0,0,0,0.3) 2px)",
                }}
            ></div>

            {/* El Orden Logo */}
            <div className="mb-8 text-center">
                <div className="w-12 h-12 border-2 border-[#1978e5]/50 rounded-sm mx-auto mb-3 flex items-center justify-center">
                    <div className="w-6 h-6 bg-[#1978e5]/30 rounded-sm"></div>
                </div>
                <h1 className="font-mono text-[#1978e5] text-lg tracking-[0.5em] font-bold">
                    EL ORDEN
                </h1>
                <p className="font-mono text-white/20 text-[9px] tracking-[0.3em] mt-1">
                    SISTEMA DE VIGILANCIA CIUDADANA v4.7.1
                </p>
            </div>

            {/* Boot terminal */}
            <div className="w-full max-w-lg px-6">
                <div className="bg-black/60 border border-white/10 rounded p-4 font-mono text-[11px] min-h-[240px]">
                    {bootLines.slice(0, visibleLines).map((line, i) => (
                        <div
                            key={i}
                            className={`leading-6 ${line.color === "green"
                                    ? "text-green-400"
                                    : line.color === "yellow"
                                        ? "text-yellow-400"
                                        : line.color === "blue"
                                            ? "text-[#1978e5] font-bold"
                                            : "text-white/60"
                                }`}
                        >
                            {line.text && (
                                <>
                                    <span className="text-white/30 mr-2">&gt;</span>
                                    {line.text}
                                </>
                            )}
                        </div>
                    ))}
                    {/* Blinking cursor */}
                    {!fadeOut && (
                        <span className="inline-block w-2 h-4 bg-white/60 animate-pulse ml-2 mt-1"></span>
                    )}
                </div>

                {/* Progress bar */}
                <div className="mt-4">
                    <div className="flex justify-between text-[9px] font-mono text-white/30 mb-1">
                        <span>CARGANDO PROTOCOLOS</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-[#1978e5] transition-all duration-300 ease-out rounded-full"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>
            </div>

            {/* Bottom disclaimer */}
            <p className="absolute bottom-6 font-mono text-[8px] text-white/15 tracking-[0.4em] uppercase text-center px-4">
                Decreto 12-A · Todo acceso es monitoreado · El Orden protege
            </p>
        </div>
    );
}
