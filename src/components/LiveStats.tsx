"use client";

import { useState, useEffect } from "react";
import { AnimatedCounter } from "./AnimatedCounter";
import { useTheme } from "@/context/ThemeContext";

// Simulated live counters that tick up in real time
function useLiveCounter(base: number, incrementPerSecond: number) {
    const [value, setValue] = useState(base);
    useEffect(() => {
        const interval = setInterval(() => {
            setValue((v) => v + incrementPerSecond + (Math.random() - 0.3) * incrementPerSecond * 0.5);
        }, 1000);
        return () => clearInterval(interval);
    }, [incrementPerSecond]);
    return Math.floor(value);
}

export function LiveStats() {
    const { theme, isHacking } = useTheme();
    const citizensMonitored = useLiveCounter(2847391, 3);
    const camerasActive = useLiveCounter(14892, 0.2);
    const reportsProcessed = useLiveCounter(89421, 1);
    const signalsBlocked = useLiveCounter(4271, 0.4);

    if (theme === "sherwood" || isHacking) return null;

    return (
        <section className="mt-16 px-4">
            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <h2 className="font-mono text-xs text-white/40 tracking-[0.3em] uppercase">
                    Estadísticas en Tiempo Real
                </h2>
                <div className="h-px flex-1 bg-white/5"></div>
                <span className="font-mono text-[9px] text-green-500/60 tracking-wider">EN VIVO</span>
            </div>

            {/* Counters grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {/* Ciudadanos Monitoreados */}
                <div className="relative group rounded-lg border border-[#1978e5]/15 bg-[#1978e5]/5 p-5 overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#1978e5]/0 via-[#1978e5]/40 to-[#1978e5]/0"></div>
                    <p className="font-mono text-[9px] text-[#1978e5]/60 tracking-[0.2em] uppercase mb-2">
                        Ciudadanos Monitoreados
                    </p>
                    <AnimatedCounter
                        target={citizensMonitored}
                        duration={1500}
                        separator={true}
                        className="text-white text-2xl md:text-3xl font-black tracking-tight font-mono block"
                    />
                    <div className="flex items-center gap-1.5 mt-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="font-mono text-[8px] text-green-500/70">ACTIVO</span>
                    </div>
                </div>

                {/* Cámaras Activas */}
                <div className="relative group rounded-lg border border-[#1978e5]/15 bg-[#1978e5]/5 p-5 overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-[#1978e5]/0 via-[#1978e5]/40 to-[#1978e5]/0"></div>
                    <p className="font-mono text-[9px] text-[#1978e5]/60 tracking-[0.2em] uppercase mb-2">
                        Cámaras Activas
                    </p>
                    <AnimatedCounter
                        target={camerasActive}
                        duration={1800}
                        separator={true}
                        className="text-white text-2xl md:text-3xl font-black tracking-tight font-mono block"
                    />
                    <div className="flex items-center gap-1.5 mt-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="font-mono text-[8px] text-green-500/70">99.8% COBERTURA</span>
                    </div>
                </div>

                {/* Reportes Procesados */}
                <div className="relative group rounded-lg border border-red-500/15 bg-red-500/5 p-5 overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-red-500/0 via-red-500/40 to-red-500/0"></div>
                    <p className="font-mono text-[9px] text-red-500/60 tracking-[0.2em] uppercase mb-2">
                        Reportes Procesados
                    </p>
                    <AnimatedCounter
                        target={reportsProcessed}
                        duration={2000}
                        separator={true}
                        className="text-white text-2xl md:text-3xl font-black tracking-tight font-mono block"
                    />
                    <div className="flex items-center gap-1.5 mt-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-pulse"></span>
                        <span className="font-mono text-[8px] text-yellow-500/70">PROCESANDO</span>
                    </div>
                </div>

                {/* Señales Bloqueadas */}
                <div className="relative group rounded-lg border border-red-500/15 bg-red-500/5 p-5 overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-red-500/0 via-red-500/40 to-red-500/0"></div>
                    <p className="font-mono text-[9px] text-red-500/60 tracking-[0.2em] uppercase mb-2">
                        Señales Piratas Bloqueadas
                    </p>
                    <AnimatedCounter
                        target={signalsBlocked}
                        duration={1600}
                        separator={true}
                        className="text-white text-2xl md:text-3xl font-black tracking-tight font-mono block"
                    />
                    <div className="flex items-center gap-1.5 mt-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                        <span className="font-mono text-[8px] text-red-500/70">AMENAZA ACTIVA</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
