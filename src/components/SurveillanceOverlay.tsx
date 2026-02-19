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
        const cameraMap: Record<string, string> = {
            "/": "CAM-001-CENTRAL",
            "/armonia": "CAM-014-ARMONIA",
            "/decretos": "CAM-022-DECRETOS",
            "/recursos": "CAM-037-RECURSOS",
            "/reglas": "CAM-045-REGLAS",
            "/terminal": "CAM-099-TERMINAL",
            "/sherwood": "CAM-ERR-??????",
        };
        setCameraId(cameraMap[pathname] || "CAM-000-UNKNOWN");
    }, [pathname]);

    // Only show on El Orden pages
    if (theme === "sherwood" || isHacking) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-[900]">
            {/* Corner brackets - surveillance camera frame */}
            {/* Top-left corner */}
            <div className="absolute top-20 left-4">
                <div className="w-8 h-8 border-t-2 border-l-2 border-white/20"></div>
            </div>
            {/* Top-right corner */}
            <div className="absolute top-20 right-4">
                <div className="w-8 h-8 border-t-2 border-r-2 border-white/20"></div>
            </div>
            {/* Bottom-left corner */}
            <div className="absolute bottom-4 left-4">
                <div className="w-8 h-8 border-b-2 border-l-2 border-white/20"></div>
            </div>
            {/* Bottom-right corner */}
            <div className="absolute bottom-4 right-4">
                <div className="w-8 h-8 border-b-2 border-r-2 border-white/20"></div>
            </div>

            {/* Top-left: REC indicator + Camera ID */}
            <div className="absolute top-[5.5rem] left-14 flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                    <span
                        className={`w-2 h-2 rounded-full transition-opacity duration-100 ${recBlink ? "bg-red-600 opacity-100 shadow-[0_0_6px_rgba(220,38,38,0.8)]" : "bg-red-600 opacity-20"
                            }`}
                    ></span>
                    <span className="font-mono text-[10px] text-red-500/80 tracking-wider font-bold">
                        REC
                    </span>
                </div>
                <span className="font-mono text-[9px] text-white/30 tracking-widest">
                    {cameraId}
                </span>
            </div>

            {/* Top-right: Timestamp */}
            <div className="absolute top-[5.5rem] right-14">
                <span className="font-mono text-[10px] text-white/30 tracking-wider">
                    {time}
                </span>
            </div>

            {/* Bottom-left: EL ORDEN branding */}
            <div className="absolute bottom-6 left-14 flex items-center gap-3">
                <span className="font-mono text-[9px] text-white/20 tracking-[0.3em] uppercase">
                    El Orden · Vigilancia Ciudadana
                </span>
            </div>

            {/* Bottom-right: Status indicators */}
            <div className="absolute bottom-6 right-14 flex items-center gap-3">
                <span className="font-mono text-[9px] text-green-500/40 tracking-wider">▮ FACIAL</span>
                <span className="font-mono text-[9px] text-green-500/40 tracking-wider">▮ AUDIO</span>
                <span className="font-mono text-[9px] text-white/20 tracking-wider">
                    {pathname === "/terminal" ? "⚠ MONITORED" : "SECURE"}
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
