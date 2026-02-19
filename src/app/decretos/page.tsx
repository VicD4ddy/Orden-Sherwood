"use client";

import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { useTheme } from "@/context/ThemeContext";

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
    },
    {
        ref: "003-CIV",
        category: "Orden de Civismo y Armonía",
        stamp: "ORDENADO",
        stampStyle: "text-[#1a1a1a] border-[#1a1a1a] rotate-[5deg]",
        title: "DECRETO 003:",
        subtitle: "SONREÍR ES UN DEBER",
        paragraphs: [
            "La moral pública es el motor de la economía y la seguridad. Una expresión de descontento es una afrenta al esfuerzo de la nación.",
            "Se exige a cada ciudadano mantener una actitud de optimismo y gratitud en espacios públicos. El ceño fruncido o la expresión de tristeza se considerará sabotaje emocional y será tratado mediante cursos de Realineación de Gratitud.",
        ],
        sigLabel: "Firma Certificada",
        signature: "A. Seraphina Thorne",
    },
];

export default function DecretosPage() {
    const router = useRouter();
    const { theme } = useTheme();

    const isCompromised = theme === "signal" || theme === "sherwood";
    const isSignal = theme === "signal";
    const isSherwood = theme === "sherwood";

    return (
        <div className={`min-h-screen font-inter antialiased transition-colors duration-700 ${isCompromised ? 'bg-[#0a0c10]' : 'bg-[#110808]'}`}>
            {/* Top Navigation Bar */}
            <Navbar />

            {/* Main Document Area */}
            <main className="relative flex min-h-screen flex-col items-center py-12 px-4 sm:px-6 lg:px-8">
                <div
                    className="w-full max-w-4xl mt-24 mb-24 shadow-[0_0_60px_-15px_rgba(0,0,0,0.3)] overflow-hidden border-x border-t border-gray-400/30 relative mx-auto"
                    style={{
                        backgroundColor: "#fdfbf7",
                        backgroundImage:
                            "url(https://www.transparenttextures.com/patterns/p6.png)",
                        boxShadow: "0 0 50px rgba(0,0,0,0.1)",
                    }}
                >
                    {/* Header Banner */}
                    <div className="border-b-4 border-double border-[#1a1a1a]/20 p-8 text-center space-y-4">
                        <div className="flex justify-center mb-6">
                            <div className="w-24 h-24 border-2 border-[#1a1a1a] flex items-center justify-center p-2">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-14 h-14 text-[#1a1a1a]">
                                    <path d="M11.584 2.376a.75.75 0 01.832 0l9 6a.75.75 0 01-.832 1.248L12 3.901 3.416 9.624a.75.75 0 01-.832-1.248l9-6z" />
                                    <path fillRule="evenodd" d="M20.25 10.332v9.918H21a.75.75 0 010 1.5H3a.75.75 0 010-1.5h.75v-9.918a.75.75 0 01.634-.74A49.109 49.109 0 0112 9c2.59 0 5.134.202 7.616.592a.75.75 0 01.634.74zm-7.5 2.418a.75.75 0 00-1.5 0v6.75a.75.75 0 001.5 0v-6.75zm3-.75a.75.75 0 01.75.75v6.75a.75.75 0 01-1.5 0v-6.75a.75.75 0 01.75-.75zM9 12.75a.75.75 0 00-1.5 0v6.75a.75.75 0 001.5 0v-6.75z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                        <h2
                            className={`text-5xl md:text-7xl font-black uppercase tracking-tighter leading-none transition-colors ${isCompromised ? 'text-red-700' : 'text-[#1a1a1a]'}`}
                            style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                            {isCompromised ? 'MENTIRAS DEL CONSEJO' : 'DECRETOS DEL ALTO CONSEJO'}
                        </h2>
                        <div className="flex items-center justify-center gap-4 py-2 border-y border-[#1a1a1a]/10">
                            <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-60 text-[#1a1a1a]">
                                Gaceta Nacional No. 1984-X
                            </span>
                            <span className="w-2 h-2 rounded-full bg-red-600"></span>
                            <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-60 text-[#1a1a1a]">
                                Año del Gran Renacimiento
                            </span>
                        </div>
                        <p className={`max-w-xl mx-auto text-sm italic font-medium transition-colors ${isCompromised ? 'text-red-900/60' : 'text-[#1a1a1a]/70'}`}>
                            {isCompromised
                                ? "La voz de la opresión ha sido silenciada. Estos mandatos ya no tienen poder sobre Sherwood. El despertar ha comenzado."
                                : "\"La Voz de la Estabilidad. Cualquier desviación de estos mandatos será interpretada como un acto de hostilidad contra el bienestar común y corregida con la severidad requerida.\""}
                        </p>
                    </div>

                    {/* Decrees */}
                    <div className="p-8 md:p-16 space-y-24">
                        {decrees.map((decree, idx) => (
                            <section
                                key={decree.ref}
                                id={`decreto-00${idx + 1}`}
                                className="relative group"
                            >
                                {/* Side Reference */}
                                <div className="absolute -left-12 top-0 hidden lg:flex flex-col items-center gap-2 opacity-20 group-hover:opacity-100 transition-opacity">
                                    <span
                                        className="text-[10px] font-bold uppercase tracking-widest text-[#1a1a1a]"
                                        style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
                                    >
                                        REF: {decree.ref}
                                    </span>
                                    <div className="w-px h-24 bg-[#1a1a1a]/30"></div>
                                </div>

                                <div className="space-y-6">
                                    {/* Category + Stamp */}
                                    <div className="flex justify-between items-start flex-wrap gap-2">
                                        <span className="text-xs font-bold tracking-widest text-red-600 uppercase">
                                            {decree.category}
                                        </span>
                                        {decree.stamp && (
                                            <span
                                                className={`inline-block border-[3px] px-3 py-0.5 text-xs font-black tracking-[2px] uppercase opacity-85 mix-blend-multiply transition-all ${isSignal ? 'text-red-700 border-red-700 line-through' : decree.stampStyle}`}
                                                style={{ transform: decree.stampStyle.includes("rotate") ? "rotate(5deg)" : "rotate(-8deg)" }}
                                            >
                                                {isSignal ? 'ANULADO' : decree.stamp}
                                            </span>
                                        )}
                                        {decree.badge && (
                                            <div className="flex items-center gap-1 text-[#1a1a1a]/30 italic text-xs">
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                                    <path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" />
                                                    <path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41z" clipRule="evenodd" />
                                                </svg>
                                                {decree.badge}
                                            </div>
                                        )}
                                    </div>

                                    {/* Title */}
                                    <h3
                                        className={`text-3xl md:text-4xl font-bold leading-tight border-l-4 pl-4 transition-colors ${isSignal ? 'text-red-800 border-red-800' : 'text-[#1a1a1a] border-red-600'}`}
                                        style={{ fontFamily: "'Playfair Display', serif" }}
                                    >
                                        <span className={isSignal ? 'line-through opacity-40' : ''}>{decree.title}</span>
                                        <br />
                                        <span className={isSignal ? 'text-red-600' : ''}>{isSignal ? `SUBVERSIÓN: ${decree.subtitle}` : decree.subtitle}</span>
                                    </h3>

                                    {/* Body */}
                                    <div className="text-sm text-[#1a1a1a]/80 font-medium leading-relaxed max-w-2xl space-y-4">
                                        {decree.paragraphs.map((p, i) => (
                                            <p key={i}>{p}</p>
                                        ))}
                                    </div>

                                    {/* Signature + Button */}
                                    <div className="flex flex-wrap items-center justify-between pt-8 border-t border-[#1a1a1a]/5 gap-6">
                                        <div className="space-y-1">
                                            <p className="text-[10px] uppercase font-bold text-[#1a1a1a]/40">
                                                {decree.sigLabel}
                                            </p>
                                            <p
                                                className="italic text-xl opacity-80 text-[#1a1a1a]"
                                                style={{ fontFamily: "'Playfair Display', serif" }}
                                            >
                                                {decree.signature}
                                            </p>
                                        </div>
                                        <button
                                            onClick={() => isSignal && router.push("/sherwood")}
                                            className={`text-[12px] font-black tracking-[0.25em] uppercase px-10 py-4 transition-all shadow-md ${isSignal ? 'bg-black text-red-500 border border-red-500 hover:bg-red-600 hover:text-white' : 'bg-red-600 hover:bg-black text-white'}`}
                                        >
                                            {isSignal ? 'REBELARSE' : 'ACEPTAR Y ACATAR'}
                                        </button>
                                    </div>
                                </div>
                            </section>
                        ))}
                    </div>

                    {/* Footer */}
                    <footer className="bg-[#1a1a1a] p-12 text-white">
                        <div className="grid md:grid-cols-2 gap-12 border-b border-white/10 pb-12 mb-12">
                            <div className="space-y-6">
                                <div className="w-16 h-16 border border-white/40 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white">
                                        <path fillRule="evenodd" d="M8.603 3.799A4.49 4.49 0 0112 2.25c1.357 0 2.573.6 3.397 1.549a4.49 4.49 0 013.498 1.307 4.491 4.491 0 011.307 3.497A4.49 4.49 0 0121.75 12a4.49 4.49 0 01-1.549 3.397 4.491 4.491 0 01-1.307 3.497 4.491 4.491 0 01-3.497 1.307A4.49 4.49 0 0112 21.75a4.49 4.49 0 01-3.397-1.549 4.49 4.49 0 01-3.498-1.306 4.491 4.491 0 01-1.307-3.498A4.49 4.49 0 012.25 12c0-1.357.6-2.573 1.549-3.397a4.49 4.49 0 011.307-3.497 4.49 4.49 0 013.497-1.307zm7.007 6.387a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h4
                                    className={`text-2xl font-bold italic transition-colors ${isSignal ? 'text-red-500' : 'text-white'}`}
                                    style={{ fontFamily: "'Playfair Display', serif" }}
                                >
                                    {isSignal ? 'Sherwood es libre.' : 'El Orden prevalece.'}
                                </h4>
                                <p className="text-xs text-white/60 leading-relaxed uppercase tracking-widest">
                                    Este documento es propiedad del Departamento de Información
                                    Central. Su copia o distribución no autorizada es castigable
                                    según el Código Penal 80.
                                </p>
                            </div>
                            <div className="flex flex-col justify-end items-end gap-4">
                                <div className="text-right">
                                    <p className="text-[10px] text-white/40 uppercase font-bold tracking-[0.3em]">
                                        Cero Tolerancia a la Traición
                                    </p>
                                    <p className="text-xs text-red-500 font-bold">
                                        LÍNEA DE DENUNCIAS: 00-1984
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-wrap justify-between gap-4 text-[10px] font-bold text-white/30 uppercase tracking-[0.2em]">
                            <span>© EL ALTO CONSEJO - TODOS LOS DERECHOS RESERVADOS</span>
                            <div className="flex gap-8">
                                <a className="hover:text-red-500 transition-colors cursor-pointer">
                                    Archivos
                                </a>
                                <a className="hover:text-red-500 transition-colors cursor-pointer">
                                    Privacidad (N/A)
                                </a>
                                <a className="hover:text-red-500 transition-colors cursor-pointer">
                                    Términos de Obediencia
                                </a>
                            </div>
                        </div>
                    </footer>
                </div>
            </main>

            {/* Grain Overlay */}
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]"></div>
        </div>
    );
}
