"use client";

import { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";
import { usePathname } from "next/navigation";

export function SurveillanceOverlay() {
    const { theme, isHacking } = useTheme();
    const pathname = usePathname();
    const [time, setTime] = useState("");
    const [recBlink, setRecBlink] = useState(true);
    const [cameraId, setCameraId] = useState("CAM-001");

    // Update clock every second
    useEffect(() => {
        const update = () => {
            const now = new Date();
            setTime(
                now.toLocaleTimeString("es-VE", { hour12: false }) +
                ":" +
                String(now.getMilliseconds()).padStart(3, "0").slice(0, 2)
            );
        };
        update();
        const interval = setInterval(update, 100);
        return () => clearInterval(interval);
    }, []);

    // REC blink
    useEffect(() => {
        const interval = setInterval(() => setRecBlink((p) => !p), 800);
        return () => clearInterval(interval);
    }, []);

    // Set camera ID based on page
    useEffect(() => {
        const isSignal = theme === "signal";
        const cameraMap: Record<string, string> = {
            "/": "CAM-001-CENTRAL",
            "/armonia": "CAM-014-ARMONIA",
            "/decretos": "CAM-022-DECRETOS",
            "/recursos": "CAM-037-RECURSOS",
            "/reglas": "CAM-045-REGLAS",
            "/terminal": "CAM-099-TERMINAL",
            "/sherwood": "CAM-ERR-??????",
        };

        let baseId = cameraMap[pathname] || "CAM-000-UNKNOWN";

        if (isSignal) {
            // Glitch the ID if signal is intercepted
            const glitches = ["ERR", "BYPASS", "HCK", "VIV"];
            const randomGlitch = glitches[Math.floor(Math.random() * glitches.length)];
            baseId = baseId.replace("CAM", `[${randomGlitch}]`);
        }

        setCameraId(baseId);
    }, [pathname, theme]);

    const isSignal = theme === "signal";

    // Only show on El Orden pages (or Signal), hide on Armonia to clear radar view
    if (theme === "sherwood" || (theme === "orden" && isHacking) || pathname === "/armonia") return null;

    return (
        <div className={`fixed inset-0 pointer-events-none z-[900] transition-colors duration-1000 ${isSignal ? 'opacity-80' : 'opacity-100'}`}>
            {/* Corner brackets - surveillance camera frame */}
            <div className="absolute top-20 left-4">
                <div className={`w-8 h-8 border-t-2 border-l-2 ${isSignal ? 'border-red-500/40 animate-pulse' : 'border-white/20'}`}></div>
            </div>
            <div className="absolute top-20 right-4">
                <div className={`w-8 h-8 border-t-2 border-r-2 ${isSignal ? 'border-red-500/40 animate-pulse' : 'border-white/20'}`}></div>
            </div>
            <div className="absolute bottom-4 left-4">
                <div className={`w-8 h-8 border-b-2 border-l-2 ${isSignal ? 'border-red-500/40 animate-pulse' : 'border-white/20'}`}></div>
            </div>
            <div className="absolute bottom-4 right-4">
                <div className={`w-8 h-8 border-b-2 border-r-2 ${isSignal ? 'border-red-500/40 animate-pulse' : 'border-white/20'}`}></div>
            </div>

            {/* Top-left: REC indicator + Camera ID */}
            <div className="absolute top-[5.5rem] left-14 flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                    <span
                        className={`w-2 h-2 rounded-full transition-opacity duration-100 ${recBlink ? (isSignal ? "bg-red-400 opacity-100 shadow-[0_0_10px_red]" : "bg-red-600 opacity-100 shadow-[0_0_6px_rgba(220,38,38,0.8)]") : "opacity-20 bg-red-600"
                            }`}
                    ></span>
                    <span className={`font-mono text-[10px] tracking-wider font-bold ${isSignal ? 'text-red-400' : 'text-red-500/80'}`}>
                        {isSignal ? "INTERCEPTED" : "REC"}
                    </span>
                </div>
                <span className={`font-mono text-[9px] tracking-widest ${isSignal ? 'text-red-500/60 font-black' : 'text-white/30'}`}>
                    {cameraId}
                </span>
            </div>

            {/* Top-right: Timestamp */}
            <div className="absolute top-[5.5rem] right-14">
                <span className={`font-mono text-[10px] tracking-wider ${isSignal ? 'text-red-500/60' : 'text-white/30'}`}>
                    {isSignal ? "[SIGNAL_SYNC_77.3]" : time}
                </span>
            </div>

            {/* Bottom-left: EL ORDEN branding (Subverted) */}
            <div className="absolute bottom-6 left-14 flex items-center gap-3">
                <span className={`font-mono text-[9px] tracking-[0.3em] uppercase ${isSignal ? 'text-red-500/40 line-through' : 'text-white/20'}`}>
                    {isSignal ? "SISTEMA COMPROMETIDO" : "El Orden · Vigilancia Ciudadana"}
                </span>
                {isSignal && (
                    <span className="font-mono text-[9px] text-white/40 tracking-[0.3em] uppercase animate-pulse">
                        SHERWOOD VIVE
                    </span>
                )}
            </div>

            {/* Bottom-right: Status indicators */}
            <div className="absolute bottom-6 right-14 flex items-center gap-3">
                <span className={`font-mono text-[9px] tracking-wider ${isSignal ? 'text-red-600 animate-pulse' : 'text-green-500/40'}`}>
                    {isSignal ? "⚠ OVERRIDE" : "▮ FACIAL"}
                </span>
                <span className={`font-mono text-[9px] tracking-wider ${isSignal ? 'text-red-600 animate-pulse' : 'text-green-500/40'}`}>
                    {isSignal ? "⚠ BYPASS" : "▮ AUDIO"}
                </span>
                <span className={`font-mono text-[9px] tracking-wider ${isSignal ? 'text-red-400 font-bold underline' : 'text-white/20'}`}>
                    {isSignal ? "EXFILTRATING_DATA..." : (pathname === "/terminal" ? "⚠ MONITORED" : "SECURE")}
                </span>
            </div>

            {/* Subtle crosshair center - only visible on hover-like effect via CSS */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04]">
                <div className="relative w-16 h-16">
                    <div className="absolute top-0 left-1/2 -translate-x-px w-px h-4 bg-white"></div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-px w-px h-4 bg-white"></div>
                    <div className="absolute left-0 top-1/2 -translate-y-px w-4 h-px bg-white"></div>
                    <div className="absolute right-0 top-1/2 -translate-y-px w-4 h-px bg-white"></div>
                    <div className="absolute inset-3 rounded-full border border-white/50"></div>
                </div>
            </div>
        </div>
    );
}
