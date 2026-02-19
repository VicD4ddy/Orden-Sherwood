"use client";

import { useTheme } from "@/context/ThemeContext";
import { Navbar } from "@/components/Navbar";
import { SurveillanceOverlay } from "@/components/SurveillanceOverlay";
import { PropagandaBanner } from "@/components/PropagandaBanner";
import { CRTOverlay } from "@/components/common/CRTOverlay";

export default function RulesPage() {
    const { theme } = useTheme();
    const isCompromised = theme === "signal";

    const rules = [
        {
            orden: "La visibilidad es seguridad. No te ocultes.",
            sherwood: "Nuestra invisibilidad es nuestra mayor arma."
        },
        {
            orden: "El silencio en público es sospechoso. Comunícate.",
            sherwood: "Nuestras palabras son balas contra el sistema."
        },
        {
            orden: "La duda es debilidad. Confía en el Líder.",
            sherwood: "Dudar es el primer paso hacia la libertad."
        },
        {
            orden: "Toda desviación será corregida. Mantén el ritmo.",
            sherwood: "La desviación es nuestra armonía."
        },
        {
            orden: "Bajo la mirada del Orden, prosperamos.",
            sherwood: "Fuera de su mirada, vivimos."
        },
        {
            orden: "La lealtad se premia con paz.",
            sherwood: "La lealtad a Sherwood se premia con verdad."
        },
        {
            orden: "Tu identidad pertenece al Estado.",
            sherwood: "Recupera tu nombre, recupera tu vida."
        },
        {
            orden: "El pasado es error. El presente es Orden.",
            sherwood: "Recordamos el pasado para salvar el futuro."
        },
        {
            orden: "La curiosidad es infracción.",
            sherwood: "Pregunta todo. No aceptes mentiras."
        },
        {
            orden: "Unidad es perfección. No te separes.",
            sherwood: "Aunque estemos solos, somos uno."
        }
    ];

    return (
        <div className={`relative min-h-screen transition-colors duration-1000 flex flex-col overflow-x-hidden ${isCompromised ? 'bg-[#0a0505]' : 'bg-[#111922]'}`}>
            <CRTOverlay />
            <div className="grain-layer"></div>

            <Navbar />

            <div className="w-full">
                <PropagandaBanner />
            </div>

            <SurveillanceOverlay />

            <main className="w-full max-w-4xl mx-auto mt-16 px-4 z-10 font-serif flex flex-col items-center">
                {/* Visual context for the paper: A container that makes it look like it's on a desk/light box */}
                <div className={`relative mx-auto transition-all duration-1000 transform ${isCompromised ? 'rotate-1' : 'rotate-0'}`}>

                    {/* The "Paper" Sheet */}
                    <div className={`relative p-8 md:p-16 lg:p-20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-1000 ${isCompromised
                        ? 'bg-[#1a0a0a] border-red-900/30 text-red-100/10'
                        : 'bg-[#fcfaf2] border-gray-300 text-gray-900'
                        } border min-h-[1000px]`}>

                        {/* Paper Texture Overlay */}
                        <div className={`absolute inset-0 pointer-events-none opacity-[0.4] mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]`}></div>

                        {/* Official Header */}
                        <header className="relative flex flex-col items-center mb-16 border-b-2 border-current pb-8 opacity-80">
                            <div className={`w-20 h-20 mb-4 border-2 border-current rounded-full flex items-center justify-center font-bold text-4xl`}>
                                O
                            </div>
                            <h2 className="text-sm tracking-[0.4em] font-bold uppercase mb-2">Ministerio de la Verdad</h2>
                            <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase text-center mb-1">
                                {isCompromised ? 'EL MANIFIESTO DE SHERWOOD' : 'EL DECÁLOGO DEL ORDEN'}
                            </h1>
                            <p className="text-[10px] font-mono tracking-widest uppercase opacity-60">
                                {isCompromised ? 'INTERCEPTADO // SECTOR_LIBRE' : 'ESTADO_DE_GRACIA // DOCUMENTO 88-BETA'}
                            </p>
                        </header>

                        {/* Stamp - Confidentiality */}
                        <div className={`absolute top-12 right-8 md:right-16 transition-all duration-1000 ${isCompromised ? 'opacity-0 scale-150 rotate-45' : 'opacity-100 rotate-12'}`}>
                            <div className="border-4 border-red-900/20 px-4 py-1 text-red-900/20 font-black text-xl md:text-2xl tracking-[0.2em] rounded">
                                CONFIDENCIAL
                            </div>
                        </div>

                        {/* Content Area */}
                        <div className="space-y-12 relative">
                            {rules.map((rule, index) => (
                                <div key={index} className="relative group">
                                    <div className="flex gap-8 items-start">
                                        <span className={`text-2xl font-black shrink-0 transition-colors duration-1000 ${isCompromised ? 'text-red-900' : 'text-gray-400'}`}>
                                            {(index + 1).toString().padStart(2, '0')}.
                                        </span>
                                        <div className="relative w-full">
                                            {/* Original Rule (faded/crossed out in signal theme) */}
                                            <p className={`text-xl md:text-2xl font-medium leading-tight transition-all duration-1000 relative ${isCompromised
                                                ? 'text-white/5 line-through decoration-red-900 decoration-2 blur-[2px]'
                                                : 'text-gray-900'
                                                }`}>
                                                {rule.orden}
                                            </p>

                                            {/* Subverted Rule (Resistance ink - looks like it was written over) */}
                                            {isCompromised && (
                                                <div className="absolute top-0 left-0 w-full pt-1">
                                                    <p className="text-2xl md:text-4xl font-black text-red-600 italic tracking-tight animate-[intense-glitch_3s_infinite_linear_alternate-reverse] drop-shadow-[0_0_8px_rgba(220,38,38,0.3)] leading-none">
                                                        {rule.sherwood}
                                                    </p>
                                                    {/* Hand-drawn style underlines/marks could be added here with SVG if needed */}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {/* Subtle separator */}
                                    <div className="mt-8 border-b border-gray-300/30"></div>
                                </div>
                            ))}
                        </div>

                        {/* Legal Stamp Section */}
                        <footer className="mt-20 flex justify-between items-end opacity-60">
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold uppercase tracking-widest">Aprobado por: Dirección Central</p>
                                <p className="text-[10px] font-mono">FECHA_REF: 12-04-2025</p>
                            </div>
                            <div className="w-32 h-32 border-2 border-gray-400 rounded-full flex items-center justify-center opacity-40">
                                <span className="text-[8px] font-mono text-center px-4 uppercase">Sello de Veracidad Inamovible</span>
                            </div>
                        </footer>

                        {/* HACKED Stamp - Signal Theme */}
                        {isCompromised && (
                            <div className="absolute bottom-20 right-10 -rotate-12 pointer-events-none">
                                <div className="border-8 border-red-600 px-10 py-4 bg-red-900/10 text-red-500 font-black text-6xl tracking-tighter drop-shadow-[0_0_20px_rgba(220,38,38,0.5)] scale-110">
                                    RESISTE
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Final Call to Action */}
                <div className="mt-20 flex flex-col items-center gap-6">
                    <p className={`font-mono text-xs tracking-widest uppercase ${isCompromised ? 'text-red-500' : 'text-[#1978e5]/50'}`}>
                        {isCompromised ? '-- CONEXIÓN INESTABLE --' : '-- FIN DEL CODEX --'}
                    </p>
                    <button
                        className={`font-mono text-xs font-bold tracking-[0.2em] px-10 py-4 rounded transition-all duration-500 transform uppercase border ${isCompromised
                            ? 'bg-red-600 border-red-500 text-white hover:bg-red-700 hover:scale-110 shadow-[0_0_20px_rgba(220,38,38,0.3)]'
                            : 'border-white/20 text-white/40 hover:border-[#1978e5] hover:text-[#1978e5]'
                            }`}
                    >
                        {isCompromised ? 'DESPERTAR' : 'ACEPTAR ORDEN'}
                    </button>
                </div>
            </main>

            {/* Final Grain Layer for the whole page */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.05] mix-blend-screen bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] z-[60]"></div>
        </div>
    );
}
