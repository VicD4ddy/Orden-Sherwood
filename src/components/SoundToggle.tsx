"use client";

import { useSound } from "@/context/SoundContext";
import { useTheme } from "@/context/ThemeContext";
import { usePathname } from "next/navigation";

export function SoundToggle() {
    const { isMuted, toggleMute } = useSound();
    const { theme, isHacking } = useTheme();
    const pathname = usePathname();

    if (isHacking || pathname === "/armonia") return null;

    return (
        <button
            onClick={toggleMute}
            className={`fixed bottom-6 left-6 z-[950] w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer group ${theme === "sherwood"
                ? "border-green-500/30 bg-black/60 hover:border-green-500/60"
                : "border-[#1978e5]/30 bg-black/60 hover:border-[#1978e5]/60"
                }`}
            title={isMuted ? "Activar sonido" : "Silenciar"}
        >
            {isMuted ? (
                // Muted icon
                <svg className="w-4 h-4 text-white/40 group-hover:text-white/70 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
            ) : (
                // Unmuted icon
                <svg className="w-4 h-4 text-white/60 group-hover:text-white/80 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
            )}
        </button>
    );
}
