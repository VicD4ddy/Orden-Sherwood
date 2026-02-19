"use client";

import { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import { useRouter } from "next/navigation";

export function OrdenCentral() {
    const { setTheme } = useTheme();
    const router = useRouter();
    const [isGlitching, setIsGlitching] = useState(false);

    const handleHack = () => {
        setIsGlitching(true);
        setTimeout(() => {
            setTheme("signal");
        }, 1500);
        setTimeout(() => {
            setIsGlitching(false);
        }, 2500);
    };

    return (
        <section className={`p-8 md:p-10 flex flex-col gap-8 ${isGlitching ? 'animate-[intense-glitch_0.2s_infinite]' : ''}`}
            style={{
                backgroundColor: '#0d141f',
                backgroundImage: 'linear-gradient(rgba(59,130,246,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.05) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
            }}
        >
            {/* Propaganda Banner */}
            <div className="w-full aspect-video max-h-[300px] bg-black/40 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.1)] overflow-hidden relative flex items-center justify-center rounded">
                {/* Grid/Scanline pattern overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-900/10 via-transparent to-blue-900/20"></div>
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: 'linear-gradient(rgba(59,130,246,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 1px)',
                        backgroundSize: '20px 20px',
                    }}
                ></div>

                <div className="relative z-10 text-center">
                    <div className="w-12 h-12 mx-auto mb-3 text-red-500 animate-pulse">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-12 h-12">
                            <path d="M11.47 3.841a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.061l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.689z" />
                            <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.432z" />
                        </svg>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black text-white leading-none tracking-tighter uppercase">
                        EL ORDEN<br />
                        <span className="text-blue-500">ES PAZ</span>
                    </h2>
                </div>
            </div>

            {/* Protocol Label */}
            <p className="text-xs font-bold tracking-[0.4em] text-blue-400/80 uppercase text-center">
        // PROTOCOLO_DE_CONDUCTA_01 //
            </p>

            {/* Directives */}
            <div className="space-y-6 max-w-xl mx-auto bg-black/20 p-6 border border-blue-500/20 rounded shadow-[0_0_15px_rgba(59,130,246,0.1)]">
                <div>
                    <span className="text-[10px] font-bold text-blue-500 mb-1 block uppercase tracking-widest">BRECHA_DETECTADA // 01</span>
                    <h4 className="font-black text-xl text-white uppercase mb-1">Directiva de Visibilidad</h4>
                    <p className="text-sm text-blue-100/60 leading-relaxed normal-case">
                        Mantenga su posición visible en todo momento. La sombra es el refugio de la duda. Quien no tiene nada que ocultar, no teme a la luz.
                    </p>
                </div>
                <div>
                    <span className="text-[10px] font-bold text-red-500 mb-1 block uppercase tracking-widest">ESTADO: REASIGNANDO // 02</span>
                    <h4 className="font-black text-xl text-white uppercase mb-1">Directiva de Expresión</h4>
                    <p className="text-sm text-blue-100/60 leading-relaxed normal-case">
                        El silencio individual es un fallo sistémico. Su voz debe resonar únicamente con la frecuencia del colectivo.
                    </p>
                </div>
                <div>
                    <span className="text-[10px] font-bold text-blue-500 mb-1 block uppercase tracking-widest">ALERTA: DISONANCIA // 03</span>
                    <h4 className="font-black text-xl text-white uppercase mb-1">Directiva de Seguridad</h4>
                    <p className="text-sm text-blue-100/60 leading-relaxed normal-case">
                        La vigilancia no es una intrusión, es el abrazo protector del Estado. Renuncie a la privacidad para obtener la paz absoluta.
                    </p>
                </div>
            </div>

            {/* Resource Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                <div className="border border-blue-500/20 bg-black/30 p-4 rounded hover:border-blue-500/50 transition-colors group">
                    <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-500/10 rounded flex items-center justify-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-blue-400">
                                <path fillRule="evenodd" d="M4.5 2A1.5 1.5 0 003 3.5v13A1.5 1.5 0 004.5 18h11a1.5 1.5 0 001.5-1.5V7.621a1.5 1.5 0 00-.44-1.06l-4.12-4.122A1.5 1.5 0 0011.378 2H4.5z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div>
                            <h5 className="text-sm font-black text-white uppercase">Protocolo de Silencio</h5>
                            <p className="text-[10px] text-white/30 font-mono">REF: ORDEN-99-ALPHA</p>
                        </div>
                    </div>
                    <p className="text-xs text-white/50 mb-3 normal-case">Directivas obligatorias sobre la comunicación en espacios públicos y la...</p>
                    <div className="flex justify-between items-center">
                        <span className="text-[9px] font-bold border border-yellow-500/50 text-yellow-400 px-1.5 py-0.5 uppercase rounded">Clasificado</span>
                        <span className="text-[10px] text-blue-400 font-bold uppercase group-hover:text-blue-300">Acceder →</span>
                    </div>
                </div>

                <div className="border border-blue-500/20 bg-black/30 p-4 rounded hover:border-blue-500/50 transition-colors group">
                    <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-500/10 rounded flex items-center justify-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-blue-400">
                                <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                                <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div>
                            <h5 className="text-sm font-black text-white uppercase">Manual de Vigilancia</h5>
                            <p className="text-[10px] text-white/30 font-mono">REF: EYE-SEC-402</p>
                        </div>
                    </div>
                    <p className="text-xs text-white/50 mb-3 normal-case">Guía técnica para el mantenimiento de terminales domésticas y el reporte de...</p>
                    <div className="flex justify-between items-center">
                        <span className="text-[9px] font-bold border border-blue-500/50 text-blue-400 px-1.5 py-0.5 uppercase rounded">Nivel 2</span>
                        <span className="text-[10px] text-blue-400 font-bold uppercase group-hover:text-blue-300">Acceder →</span>
                    </div>
                </div>

                <div className="border border-blue-500/20 bg-black/30 p-4 rounded hover:border-blue-500/50 transition-colors group">
                    <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-500/10 rounded flex items-center justify-center shrink-0">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-blue-400">
                                <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div>
                            <h5 className="text-sm font-black text-white uppercase">Estatutos de Lealtad</h5>
                            <p className="text-[10px] text-white/30 font-mono">REF: LAW-CORE-001</p>
                        </div>
                    </div>
                    <p className="text-xs text-white/50 mb-3 normal-case">Marco legal sobre la devoción al sistema y las consecuencias de la desviación...</p>
                    <div className="flex justify-between items-center">
                        <span className="text-[9px] font-bold border border-red-500/50 text-red-400 px-1.5 py-0.5 uppercase rounded">Obligatorio</span>
                        <span className="text-[10px] text-blue-400 font-bold uppercase group-hover:text-blue-300">Acceder →</span>
                    </div>
                </div>
            </div>

            {/* HACKEAR Button */}
            <div className="flex flex-col items-center mt-4">
                <button
                    onClick={handleHack}
                    className="w-full max-w-xl bg-blue-600 text-white hover:bg-blue-500 transition-all py-4 text-2xl font-black tracking-widest border-b-4 border-blue-800 shadow-[0_0_20px_rgba(59,130,246,0.4)] uppercase rounded"
                >
                    HACKEAR
                </button>
                <p className="mt-3 text-[10px] text-center font-bold text-red-500 animate-pulse font-mono">
                    SISTEMA: CRÍTICO | USUARIO: NO AUTORIZADO | TERMINAL: 0X8F2A
                </p>
            </div>
        </section>
    );
}
