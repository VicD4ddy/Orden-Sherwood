"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

export function SocialCreditWidget() {
    const { theme, showSocialCredit, setShowSocialCredit } = useTheme();
    const [score, setScore] = useState(842.5);
    const [flicker, setFlicker] = useState(false);

    const isCompromised = theme === "signal" || theme === "sherwood";
    const isSignal = theme === "signal";
    const isSherwood = theme === "sherwood";

    useEffect(() => {
        const interval = setInterval(() => {
            if (isSignal && showSocialCredit) {
                setFlicker(true);
                setTimeout(() => setFlicker(false), 150);
            }
        }, 3000);
        return () => clearInterval(interval);
    }, [isSignal, showSocialCredit]);

    if (!showSocialCredit) return null;

    return (
        <div className="fixed bottom-20 right-6 z-[45] pointer-events-auto animate-in slide-in-from-right-10 duration-500">
            <div className={`relative p-3 border backdrop-blur-md transition-all duration-700 w-48 shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${isSherwood
                ? "bg-black/80 border-green-500/40 text-green-500 font-mono"
                : isSignal
                    ? "bg-red-950/40 border-red-500/50 text-red-500 font-mono italic animate-[pulse_4s_infinite]"
                    : "bg-[#111922]/80 border-[#1978e5]/30 text-[#1978e5] font-inter"
                }`}>
                {/* Close Button */}
                <button
                    onClick={() => setShowSocialCredit(false)}
                    className="absolute -top-2 -right-2 w-5 h-5 bg-black border border-white/20 rounded-full flex items-center justify-center text-[10px] hover:bg-red-600 hover:border-red-600 transition-colors z-50 text-white"
                >
                    ✕
                </button>

                {/* Decoration corners */}
                <div className={`absolute -top-1 -left-1 w-2 h-2 border-t-2 border-l-2 ${isSherwood ? 'border-green-500' : isSignal ? 'border-red-600' : 'border-[#1978e5]'}`}></div>
                <div className={`absolute -bottom-1 -right-1 w-2 h-2 border-b-2 border-r-2 ${isSherwood ? 'border-green-500' : isSignal ? 'border-red-600' : 'border-[#1978e5]'}`}></div>

                <div className="flex justify-between items-start mb-2">
                    <span className="text-[9px] font-black uppercase tracking-widest opacity-70">
                        {isSherwood ? "REPUTACIÓN_CANAL" : isSignal ? "ERROR_DATA_CORRUPT" : "CRÉDITOS SOCIALES"}
                    </span>
                    <div className={`w-1.5 h-1.5 rounded-full ${isSherwood ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : isSignal ? "bg-red-600 animate-ping" : "bg-[#1978e5] shadow-[0_0_8px_#1978e5]"}`}></div>
                </div>

                <div className="flex flex-col">
                    <div className="flex items-baseline gap-1">
                        <span className={`text-2xl font-black tracking-tighter ${flicker ? 'opacity-0' : 'opacity-100'}`}>
                            {isSherwood ? "MAX" : isSignal ? (Math.random() > 0.8 ? "NULL" : "---.-") : score.toFixed(1)}
                        </span>
                        <span className="text-[10px] opacity-50 font-bold">{isSherwood ? "LVL_∞" : "PTS"}</span>
                    </div>

                    <div className={`mt-2 py-1 px-2 text-[10px] font-bold uppercase tracking-tight text-center transition-colors ${isSherwood
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : isSignal
                            ? "bg-red-600/20 text-red-400 border border-red-500/30 line-through decoration-red-900"
                            : "bg-[#1978e5]/10 text-white border border-[#1978e5]/20"
                        }`}>
                        {isSherwood ? "DESPIERTO / LIBRE" : isSignal ? "CIUDADANO_BAJO_SOSPECHA" : "CIUDADANO EJEMPLAR"}
                    </div>
                </div>

                {/* Aesthetic Bars */}
                <div className="mt-3 flex gap-0.5 h-1">
                    {[...Array(12)].map((_, i) => (
                        <div
                            key={i}
                            className={`flex-1 transition-all duration-500 ${isSherwood
                                ? "bg-green-500"
                                : isSignal
                                    ? (i % 3 === 0 ? "bg-red-600" : "bg-red-900/20")
                                    : (i < 10 ? "bg-[#1978e5]" : "bg-white/5")
                                }`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
