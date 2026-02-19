"use client";

import { useTheme } from "@/context/ThemeContext";

// Scrolling propaganda slogans
const slogans = [
    "EL ORDEN ES PAZ",
    "TU OBEDIENCIA GARANTIZA TU SEGURIDAD",
    "REPORTA TODA ANOMALÍA",
    "LA ARMONÍA ES UN DEBER CIUDADANO",
    "SILENCIO = ESTABILIDAD",
    "EL ARTE SIN LICENCIA ES SUBVERSIÓN",
    "CONFÍA EN EL SISTEMA",
    "LA MÚSICA NO AUTORIZADA ES DELITO",
    "CIUDADANO FELIZ, ESTADO FUERTE",
    "TODA FRECUENCIA PIRATA SERÁ ELIMINADA",
    "LA LEALTAD ES LA MAYOR VIRTUD",
    "EL PENSAMIENTO LIBRE CONTAMINA",
    "PROTEGE EL ORDEN. PROTEGE TU FUTURO",
    "DECRETO 44-B: REUNIONES NO AUTORIZADAS = DETENCIÓN",
];

const resistanceSlogans = [
    "SHERWOOD VIVE",
    "LA SEÑAL NO PUEDE SER SILENCIADA",
    "DESPIERTA CIUDADANO",
    "EL ORDEN MIENTE",
    "ROMPAN EL SILENCIO",
    "FRECUENCIA 77.3 MHZ LIBRE",
    "NO SOMOS SUS NÚMEROS",
    "MEMORIA CONTRA EL OLVIDO",
    "LA MÚSICA ES RESISTENCIA",
    "ELLOS TE MIRAN, NOSOTROS TE ESCUCHAMOS",
];

export function PropagandaBanner() {
    const { theme, isHacking } = useTheme();

    if (theme === "sherwood" || (theme === "orden" && isHacking)) return null;

    const isSignal = theme === "signal";
    const currentSlogans = isSignal ? resistanceSlogans : slogans;
    // Double the slogans for seamless loop
    const tickerContent = [...currentSlogans, ...currentSlogans];

    return (
        <div className={`w-full overflow-hidden border-y py-2.5 relative transition-colors duration-500 ${isSignal ? 'bg-red-950/20 border-red-500/30' : 'bg-[#1978e5]/10 border-[#1978e5]/20'}`}>
            {/* Scanline overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                    backgroundImage:
                        "repeating-linear-gradient(0deg, transparent, transparent 1px, rgba(0,0,0,0.15) 1px, rgba(0,0,0,0.15) 2px)",
                }}
            ></div>

            {/* Scrolling ticker */}
            <div className="propaganda-ticker flex whitespace-nowrap">
                {tickerContent.map((slogan, i) => (
                    <span key={i} className="inline-flex items-center shrink-0">
                        <span className={`font-mono text-[11px] md:text-xs tracking-[0.25em] uppercase font-bold px-6 transition-colors duration-500 ${isSignal ? 'text-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.3)]' : 'text-[#1978e5]/70'}`}>
                            {slogan}
                        </span>
                        <span className={`${isSignal ? 'text-red-500/40' : 'text-red-500/40'} text-[8px]`}>◆</span>
                    </span>
                ))}
            </div>
        </div>
    );
}
