"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";

export function SherwoodReveal({ isActive, onComplete }: { isActive: boolean; onComplete: () => void }) {
    const router = useRouter();
    const { setTheme } = useTheme();
    const [phase, setPhase] = useState(0);

    const runReveal = useCallback(() => {
        if (!isActive) return;

        // Phase 1: Intense signal battle (0-2s)
        setPhase(1);

        // Phase 2: System breakthrough (2-4s)
        setTimeout(() => setPhase(2), 2000);

        // Phase 3: Artistic awakening (4-5.5s)
        setTimeout(() => setPhase(3), 4000);

        // Phase 4: SYSTEM CRASH (5.5-7s)
        setTimeout(() => setPhase(4), 5500);

        // Phase 5: Final switch (7s)
        setTimeout(() => {
            setTheme("sherwood");
            router.push("/sherwood");
            onComplete();
        }, 7000);
    }, [isActive, setTheme, onComplete, router]);

    useEffect(() => {
        if (isActive) runReveal();
    }, [isActive, runReveal]);

    if (!isActive) return null;

    return (
        <div className="fixed inset-0 z-[10000] bg-black flex items-center justify-center overflow-hidden">
            {/* Background elements */}
            <div className={`absolute inset-0 transition-opacity duration-1000 ${phase >= 1 ? "opacity-100" : "opacity-0"}`}>
                <div className="absolute inset-0 bg-red-900/30 mix-blend-overlay animate-pulse" />
                <div className="absolute inset-0 hack-noise opacity-40 animate-[vhs-tracking_0.2s_infinite]" />

                {/* VHS Tracking Lines */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                    {Array.from({ length: 15 }).map((_, i) => (
                        <div key={i} className="h-px bg-white w-full absolute"
                            style={{
                                top: `${Math.random() * 100}%`,
                                opacity: Math.random(),
                                animation: `scanline-fast ${Math.random() * 2 + 1}s linear infinite`,
                                animationDelay: `${Math.random() * 5}s`
                            }} />
                    ))}
                </div>
            </div>

            {/* Sequence phases */}
            <div className="relative z-10 text-center px-6 max-w-5xl">
                {phase === 1 && (
                    <div className="space-y-4">
                        <h2 className="text-red-600 font-black text-6xl md:text-[12rem] italic tracking-tighter hack-glitch-text leading-none uppercase"
                            style={{ animation: 'chromatic-aberration 0.1s infinite, screen-shake 0.1s infinite' }}>
                            RUPTURA
                        </h2>
                        <div className="w-full h-2 bg-white/10 mx-auto overflow-hidden relative border border-white/5">
                            <div className="h-full bg-red-600 animate-[marquee_0.5s_infinite]" style={{ width: '30%' }} />
                        </div>
                    </div>
                )}

                {phase === 2 && (
                    <div className="space-y-6 animate-sherwood-reveal">
                        <h2 className="text-white font-black text-7xl md:text-[14rem] tracking-tight uppercase italic line-through decoration-red-600 decoration-[10px] md:decoration-[20px] leading-tight"
                            style={{ animation: 'chromatic-aberration 0.3s infinite, screen-shake 0.2s infinite' }}>
                            EL ORDEN
                        </h2>
                        <div className="text-red-600 font-mono text-xl md:text-5xl animate-pulse font-black tracking-widest bg-white/5 py-4 inline-block px-8">
                            &gt; SUBVIRTIENDO_AUTORIDAD
                        </div>
                    </div>
                )}

                {phase === 3 && (
                    <div className="space-y-12">
                        <h2 className="text-white font-black text-8xl md:text-[18rem] tracking-tighter uppercase leading-[0.8] hack-glitch-text"
                            style={{ animation: 'chromatic-aberration 0.05s infinite, screen-shake 0.1s infinite' }}>
                            SHERWOOD
                        </h2>
                        <div className="relative h-1 w-full bg-red-600/30 overflow-hidden">
                            <div className="absolute inset-0 bg-red-600 animate-[marquee_0.2s_infinite]" />
                        </div>
                        <p className="text-white font-mono text-lg md:text-2xl tracking-[1em] animate-pulse font-black">
                            DESPERTAR_TOTAL
                        </p>
                    </div>
                )}

                {phase === 4 && (
                    <div className="space-y-4 animate-[system-crash_0.1s_infinite]">
                        <div className="bg-[#1978e5] text-white p-8 md:p-16 border-4 border-white inline-block">
                            <h2 className="text-4xl md:text-6xl font-black mb-4">CRITICAL_SYSTEM_FAILURE</h2>
                            <p className="font-mono text-sm md:text-xl text-left border-t border-white/30 pt-4">
                                SE HA DETECTADO UNA VIOLACIÓN DE PROTOCOLO NIVEL 0.<br />
                                EL NÚCLEO DEL ORDEN HA SIDO COMPROMETIDO.<br />
                                INICIANDO VOLCADO DE MEMORIA...<br />
                                [ERROR: NO SE PUEDE RECUPERAR]
                            </p>
                        </div>
                    </div>
                )}
            </div>

            {/* Final flash artifact layer */}
            {phase === 5 && (
                <div className="absolute inset-0 bg-white z-[10001] flex items-center justify-center">
                    <div className="text-[12rem] md:text-[25rem] font-black text-black select-none opacity-10 animate-pulse">
                        X
                    </div>
                </div>
            )}
        </div>
    );
}
