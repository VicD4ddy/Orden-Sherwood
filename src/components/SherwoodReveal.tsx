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

        // Phase 3: Artistic awakening (4-6s)
        setTimeout(() => setPhase(3), 4000);

        // Phase 4: Final switch (6s)
        setTimeout(() => {
            setTheme("sherwood");
            router.push("/sherwood");
            onComplete();
        }, 6000);
    }, [isActive, setTheme, onComplete, router]);

    useEffect(() => {
        if (isActive) runReveal();
    }, [isActive, runReveal]);

    if (!isActive) return null;

    return (
        <div className="fixed inset-0 z-[10000] bg-black flex items-center justify-center overflow-hidden">
            {/* Background elements */}
            <div className={`absolute inset-0 transition-opacity duration-1000 ${phase >= 1 ? "opacity-100" : "opacity-0"}`}>
                <div className="absolute inset-0 bg-red-900/20 mix-blend-overlay animate-pulse" />
                <div className="absolute inset-0 hack-noise opacity-20" />
            </div>

            {/* Sequence phases */}
            <div className="relative z-10 text-center px-6">
                {phase === 1 && (
                    <div className="space-y-4">
                        <h2 className="text-red-500 font-black text-4xl md:text-8xl italic tracking-tighter hack-glitch-text">
                            RUPTURA DE CONTROL
                        </h2>
                        <div className="w-64 h-1 bg-white/10 mx-auto overflow-hidden">
                            <div className="h-full bg-red-600 animate-[scanline_1s_infinite]" />
                        </div>
                    </div>
                )}

                {phase === 2 && (
                    <div className="space-y-6 animate-sherwood-reveal">
                        <h2 className="text-white font-black text-5xl md:text-9xl tracking-tight uppercase italic line-through decoration-red-600">
                            EL ORDEN
                        </h2>
                        <div className="text-red-600 font-mono text-xl md:text-3xl animate-pulse">
                            &gt; OVERRIDING_AUTHORITY_0x7B
                        </div>
                    </div>
                )}

                {phase === 3 && (
                    <div className="space-y-8">
                        <h2 className="text-white font-black text-6xl md:text-[12rem] tracking-tighter uppercase leading-none hack-glitch-text">
                            SHERWOOD
                        </h2>
                        <p className="text-white/60 font-mono text-sm tracking-[0.5em] animate-pulse">
                            DESPERTAR COMPLETO
                        </p>
                    </div>
                )}
            </div>

            {/* Final flash */}
            <div className={`absolute inset-0 bg-white transition-opacity duration-500 ${phase === 4 ? "opacity-100" : "opacity-0"}`} />
        </div>
    );
}
