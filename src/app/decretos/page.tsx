"use client";

import { useTheme } from "@/context/ThemeContext";
import { Navbar } from "@/components/Navbar";
import { SurveillanceOverlay } from "@/components/SurveillanceOverlay";
import { PropagandaBanner } from "@/components/PropagandaBanner";
import { CRTOverlay } from "@/components/common/CRTOverlay";

export default function DecretosPage() {
    const { theme } = useTheme();
    const isCompromised = theme === "signal" || theme === "sherwood";

    const decrees = [
        {
            ref: "001-SEC",
            category: "Orden de Seguridad Nacional",
            stamp: "VIGENTE",
            stampStyle: "text-red-600 border-red-600",
            title: "DECRETO 001:",
            subtitle: "EL SILENCIO ES COMPLICIDAD",
            paragraphs: [
                "Es el deber sagrado de cada ciudadano informar sobre cualquier conducta irregular en su entorno inmediato. El silencio ante la traición es traición en sí misma.",
                "Toda omisión de reporte sobre actividades sospechosas, diálogos disidentes o comportamientos que se alejen de la norma establecida será sancionada bajo el Código de Lealtad Activa. La vigilancia no es una carga, es el abrazo protector del Estado.",
            ],
            sigLabel: "Firma del Alto Consejo",
            signature: "M. Valerius Primus",
            sherwoodTitle: "LA VOZ ES NUESTRA ARMA",
            sherwoodSubtitle: "EL SILENCIO HA TERMINADO",
        },
        {
            ref: "002-EST",
            category: "Orden de Estabilidad Social",
            stamp: null,
            stampStyle: "",
            badge: "Transparencia Total",
            title: "DECRETO 002:",
            subtitle: "LA PRIVACIDAD ES UN RIESGO",
            paragraphs: [
                "La transparencia total garantiza la paz colectiva. Aquel que nada oculta, nada teme. Los espacios de sombra son el cultivo de la duda y el desorden.",
                "Se establece la obligatoriedad de mantener dispositivos de audio y video en estado activo dentro de recintos privados. La privacidad es un concepto arcaico que solo sirve a quienes desean actuar fuera de la luz del Orden.",
            ],
            sigLabel: "Sello de Autoridad",
            signature: "El Alto Consejo",
            sherwoodTitle: "EL SECRETO ES LIBERTAD",
            sherwoodSubtitle: "LA PRIVACIDAD ES UN DERECHO",
        },
        {
            ref: "003-CIV",
            category: "Orden de Civismo y Armonía",
            stamp: "ORDENADO",
            stampStyle: "text-[#1a1a1a] border-[#1a1a1a]",
            title: "DECRETO 003:",
            subtitle: "SONREÍR ES UN DEBER",
            paragraphs: [
                "La moral pública es el motor de la economía and la seguridad. Una expresión de descontento es una afrenta al esfuerzo de la nación.",
                "Se exige a cada ciudadano mantener una actitud de optimismo y gratitud en espacios públicos. El ceño fruncido o la expresión de tristeza se considerará sabotaje emocional y será tratado mediante cursos de Realineación de Gratitud.",
            ],
            sigLabel: "Firma Certificada",
            signature: "A. Seraphina Thorne",
            sherwoodTitle: "EL GRITO ES VIDA",
            sherwoodSubtitle: "TU DOLOR ES REAL",
        },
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

            <main className="w-full max-w-4xl mx-auto mt-16 px-4 z-10 font-serif flex flex-col items-center pb-20">
                {/* Document Container */}
                <div className={`relative mx-auto transition-all duration-1000 transform ${isCompromised ? 'rotate-[-0.5deg]' : 'rotate-0'}`}>

                    {/* The "Paper" Sheet */}
                    <div className={`relative p-8 md:p-16 lg:p-20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transition-all duration-1000 ${isCompromised
                        ? 'bg-[#1a0a0a] border-red-900/30 text-red-100/10'
                        : 'bg-[#fcfaf2] border-gray-300 text-gray-900'
                        } border min-h-[1200px]`}>

                        {/* Paper Texture Overlay */}
                        <div className={`absolute inset-0 pointer-events-none opacity-[0.4] mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/handmade-paper.png')]`}></div>

                        {/* Official Header */}
                        <header className="relative flex flex-col items-center mb-16 border-b-2 border-current pb-8 opacity-80">
                            <div className={`w-20 h-20 mb-4 border-2 border-current rounded-full flex items-center justify-center font-bold text-4xl`}>
                                O
                            </div>
                            <h2 className="text-sm tracking-[0.4em] font-bold uppercase mb-2">Ministerio de la Verdad</h2>
                            <h1 className="text-3xl md:text-5xl font-black tracking-tight uppercase text-center mb-1">
                                {isCompromised ? 'LAS MENTIRAS DEL CONSEJO' : 'DECRETOS NACIONALES'}
                            </h1>
                            <p className="text-[10px] font-mono tracking-widest uppercase opacity-60">
                                {isCompromised ? 'INTERCEPTADO // EXPEDIENTE_LIBRE' : 'GACETA OFICIAL // REGISTRO 1984-X'}
                            </p>
                        </header>

                        {/* Confidentiality Stamp */}
                        <div className={`absolute top-12 right-8 md:right-16 transition-all duration-1000 ${isCompromised ? 'opacity-0 scale-150 rotate-45' : 'opacity-100 rotate-12'}`}>
                            <div className="border-4 border-red-900/20 px-4 py-1 text-red-900/20 font-black text-xl md:text-2xl tracking-[0.2em] rounded">
                                CLASIFICADO
                            </div>
                        </div>

                        {/* Decrees Loop */}
                        <div className="space-y-24 relative">
                            {decrees.map((decree, index) => (
                                <section key={decree.ref} className="relative">
                                    {/* Category & Status Stamp */}
                                    <div className="flex justify-between items-start mb-6">
                                        <span className="text-xs font-bold tracking-widest uppercase opacity-50">
                                            {decree.category}
                                        </span>
                                        {decree.stamp && (
                                            <div className={`border-2 px-3 py-0.5 text-[10px] font-black tracking-widest uppercase transform rotate-[-12deg] transition-all duration-1000 ${isCompromised
                                                ? 'text-red-600 border-red-600 line-through opacity-30 shadow-[0_0_10px_rgba(220,38,38,0.2)]'
                                                : decree.stampStyle
                                                }`}>
                                                {isCompromised ? 'ANULADO' : decree.stamp}
                                            </div>
                                        )}
                                    </div>

                                    {/* Decree Heading */}
                                    <div className="relative mb-8">
                                        <div className={`transition-all duration-1000 ${isCompromised ? 'opacity-10 blur-[2px] line-through decoration-red-900 decoration-2' : 'opacity-100'}`}>
                                            <h3 className="text-2xl font-black tracking-tighter mb-1">{decree.title}</h3>
                                            <p className="text-3xl md:text-4xl font-black tracking-tight leading-none">{decree.subtitle}</p>
                                        </div>

                                        {/* Subversive Overlay */}
                                        {isCompromised && (
                                            <div className="absolute top-0 left-0 w-full z-10">
                                                <h3 className="text-2xl font-black text-red-600/80 italic tracking-tighter mb-1 animate-pulse">
                                                    SHERWOOD :: {decree.sherwoodTitle}
                                                </h3>
                                                <p className="text-3xl md:text-5xl font-black text-red-600 italic tracking-tighter leading-none drop-shadow-[0_0_10px_rgba(220,38,38,0.4)] animate-[intense-glitch_4s_infinite_linear_alternate-reverse]">
                                                    {decree.sherwoodSubtitle}
                                                </p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Paragraphs */}
                                    <div className="space-y-4">
                                        {decree.paragraphs.map((p, i) => (
                                            <p key={i} className={`text-base md:text-lg font-medium leading-relaxed transition-all duration-1000 ${isCompromised ? 'text-white/5 blur-[1px]' : 'text-gray-900/80'
                                                }`}>
                                                {p}
                                            </p>
                                        ))}
                                    </div>

                                    {/* Signatures Area */}
                                    <div className="mt-10 flex justify-between items-end transition-all duration-1000">
                                        <div className="space-y-1">
                                            <p className="text-[10px] uppercase font-bold opacity-40">{decree.sigLabel}</p>
                                            <p className={`text-2xl italic transition-all duration-1000 ${isCompromised ? 'text-red-900/20 line-through' : 'opacity-80'}`} style={{ fontFamily: "'Playfair Display', serif" }}>
                                                {decree.signature}
                                            </p>
                                        </div>
                                        {isCompromised && (
                                            <div className="text-right">
                                                <p className="text-[10px] uppercase font-bold text-red-600 italic">Validado por Sherwood</p>
                                                <div className="w-24 h-8 bg-red-600 text-white flex items-center justify-center font-black text-xs tracking-widest transform rotate-[-2deg] shadow-[0_4px_10px_rgba(220,38,38,0.4)]">
                                                    LIBRE
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-12 border-b border-current opacity-10"></div>
                                </section>
                            ))}
                        </div>

                        {/* Formal Footer */}
                        <footer className="mt-20 flex justify-between items-end opacity-60">
                            <div className="space-y-1">
                                <p className="text-[10px] font-bold uppercase tracking-widest">Aprobado por: El Alto Consejo</p>
                                <p className="text-[10px] font-mono tracking-tighter">REF_GACETA: 1984-X-ALPHA</p>
                            </div>
                            <div className="w-32 h-32 border-2 border-current rounded-full flex items-center justify-center opacity-40 group hover:opacity-100 transition-opacity">
                                <span className="text-[8px] font-mono text-center px-4 uppercase leading-tight">
                                    {isCompromised ? 'Sello Corrompido por la Verdad' : 'Sello Infalible de Autoridad'}
                                </span>
                            </div>
                        </footer>

                        {/* HACKED Stamp - Signal Theme */}
                        {isCompromised && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20 overflow-hidden">
                                <div className="border-[15px] border-red-600 px-12 py-6 bg-red-950/20 text-red-500 font-black text-[120px] md:text-[200px] tracking-tighter drop-shadow-[0_0_30px_rgba(220,38,38,0.6)] transform rotate-[-25deg] uppercase opacity-20">
                                    NULIDAD
                                </div>
                            </div>
                        )}

                        {isCompromised && (
                            <div className="absolute bottom-40 left-10 rotate-12 pointer-events-none z-20">
                                <div className="border-4 border-red-600 px-6 py-2 bg-red-900/10 text-red-500 font-black text-4xl tracking-tighter drop-shadow-[0_0_15px_rgba(220,38,38,0.4)]">
                                    DESPIERTA
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Final Call to Action area consistent with the site */}
                <div className="mt-20 flex flex-col items-center gap-6">
                    <p className={`font-mono text-xs tracking-widest uppercase ${isCompromised ? 'text-red-500 animate-pulse' : 'text-[#1978e5]/50'}`}>
                        {isCompromised ? '-- LOS DECRETOS HAN MUERTO --' : '-- SIGUE LAS DIRECTIVAS --'}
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

            {/* Global Grain Layer */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.05] mix-blend-screen bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] z-[60]"></div>
        </div>
    );
}
