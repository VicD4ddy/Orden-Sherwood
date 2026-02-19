"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { useTheme } from "@/context/ThemeContext";
import { useSound } from "@/context/SoundContext";

const resources = [
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path fillRule="evenodd" d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625zM7.5 15a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5A.75.75 0 017.5 15zm.75 2.25a.75.75 0 000 1.5H12a.75.75 0 000-1.5H8.25z" clipRule="evenodd" />
                <path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" />
            </svg>
        ),
        title: "Protocolo de Silencio",
        ref: "ORDEN-99-ALPHA",
        description: "'Reporta lo inusual. El silencio es complicidad y será castigada.' — Directivas sobre la comunicación en espacios públicos.",
        badge: "Clasificado",
        badgeColor: "primary",
        accessible: true,
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                <path fillRule="evenodd" d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 010-1.113zM17.25 12a5.25 5.25 0 11-10.5 0 5.25 5.25 0 0110.5 0z" clipRule="evenodd" />
            </svg>
        ),
        title: "Manual de Vigilancia",
        ref: "EYE-SEC-402",
        description: "'Mantente visible. No hay nada que temer si no tienes nada que ocultar.' — Guía técnica para mantenimiento de terminales domésticas.",
        badge: "Nivel 2",
        badgeColor: "primary",
        accessible: true,
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM6.262 6.072a8.25 8.25 0 1010.562-.766 4.5 4.5 0 01-1.318 1.357L14.25 7.5l.165.33a.809.809 0 01-1.086 1.085l-.604-.302a1.125 1.125 0 00-1.298.21l-.132.131c-.439.44-.439 1.152 0 1.591l.296.296c.256.257.622.374.98.314l1.17-.195c.323-.054.654.036.905.245l1.33 1.108c.32.267.46.694.358 1.1a8.7 8.7 0 01-2.288 4.04l-.723-.724a1.125 1.125 0 00-1.298-.21l-.153.076a1.125 1.125 0 01-1.37-.266l-.664-.793a.75.75 0 01.174-1.093l.766-.51a.75.75 0 00.258-.923L7.82 8.087z" clipRule="evenodd" />
            </svg>
        ),
        title: "Estatutos de Lealtad",
        ref: "LAW-CORE-001",
        description: "'No cuestiones la verdad oficial. Hay una sola versión de los hechos, y El Orden ya la verificó por ti.' — Marco legal de devoción al sistema.",
        badge: "Obligatorio",
        badgeColor: "danger",
        accessible: true,
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08z" clipRule="evenodd" />
            </svg>
        ),
        title: "Protocolo 7B — Manual Operativo",
        ref: "PROTO-7B-OPS",
        description: "4 fases de supresión artística: Aislamiento, Viralización Trivial, Indiferencia Masiva, Convencerlos de que No Importan.",
        badge: "Alto Mando",
        badgeColor: "danger",
        accessible: true,
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
            </svg>
        ),
        title: "Reglas del Orden para Ciudadanos",
        ref: "REGLAS-5-CORE",
        description: "'Sonríe en público. La felicidad colectiva es más importante que tu estado de ánimo individual.' — Las 5 reglas fundamentales.",
        badge: "Memorizar",
        badgeColor: "danger",
        accessible: true,
    },
    {
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 00-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 00-2.282.819l-.922 1.597a1.875 1.875 0 00.432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 000 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 00-.432 2.385l.922 1.597a1.875 1.875 0 002.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 002.28-.819l.923-1.597a1.875 1.875 0 00-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 000-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 00-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 00-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 00-1.85-1.567h-1.843zM12 15.75a3.75 3.75 0 100-7.5 3.75 3.75 0 000 7.5z" clipRule="evenodd" />
            </svg>
        ),
        title: "Guía de Defensa Anti-Hackeo",
        ref: "CYBER-DEF-X99",
        description: "Contramedidas contra señales piratas, inyecciones SQL, y transmisiones encriptadas de 'La Resistencia'. Actualizado tras 47 intentos recientes.",
        badge: "Urgente",
        badgeColor: "danger",
        accessible: true,
    },
    {
        icon: null,
        title: "Protocolos Omega — Fase Final",
        ref: "REDACTED",
        description: "'Cuando los artistas se cansan... El Orden no necesita mover un dedo más.' — Acceso restringido. Solo Alto Mando.",
        badge: null,
        badgeColor: "",
        accessible: false,
    },
];

const bars = [50, 75, 66, 100, 83, 100, 66, 50, 75, 66];

export default function RecursosPage() {
    const router = useRouter();
    const { theme, setTheme } = useTheme();
    const { playBeep } = useSound();

    const [isScanning, setIsScanning] = useState(false);
    const [isVerifying, setIsVerifying] = useState(false);

    const isCompromised = theme === "signal" || theme === "sherwood";
    const isSignal = theme === "signal";
    const isSherwood = theme === "sherwood";

    const handleAction = () => {
        if (isSignal) {
            setTheme("orden");
            return;
        }

        if (isSherwood) {
            router.push("/sherwood");
            return;
        }

        // Start Biometric Scan Sequence
        setIsScanning(true);
        playBeep();

        setTimeout(() => {
            setIsScanning(false);
            setIsVerifying(true);

            // Wait in "Verifying" state before final glitch
            setTimeout(() => {
                setTheme("signal");
                setIsVerifying(false);
            }, 1200);
        }, 1500);
    };

    return (
        <div className={`text-slate-100 min-h-screen flex flex-col font-inter selection:bg-red-500/30 transition-colors duration-700 ${isCompromised ? 'bg-[#0d1117]' : 'bg-[#0a0a0c]'}`}>
            {/* Grid pattern */}
            <div className="fixed inset-0 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, ${isCompromised ? '#dc2626' : '#1978e5'} 1px, transparent 1px)`, backgroundSize: "40px 40px", opacity: 0.05 }}></div>

            {/* Navigation */}
            <Navbar />

            <main className="flex-1 flex flex-col lg:flex-row max-w-[1600px] mx-auto w-full p-6 gap-6 relative">
                {/* Sidebar: Compliance Metrics */}
                <aside className="w-full lg:w-80 flex flex-col gap-6 order-2 lg:order-1 relative z-20">
                    <div className={`border rounded-xl p-5 flex flex-col gap-6 relative transition-colors ${isSignal ? 'bg-red-950/10 border-red-500/20' : 'bg-[#111821]/40 border-[#243447]'}`}>
                        {/* Bracket corners */}
                        <div className={`absolute top-0 left-0 w-[10px] h-[10px] border-t-2 border-l-2 ${isSignal ? 'border-red-500' : 'border-[#1978e5]'}`}></div>
                        <div className={`absolute bottom-0 right-0 w-[10px] h-[10px] border-b-2 border-r-2 ${isSignal ? 'border-red-500' : 'border-[#1978e5]'}`}></div>

                        <div className="flex items-center justify-between">
                            <h3 className="text-sm font-bold tracking-widest uppercase text-slate-400">{isSignal ? 'INTELIGENCIA' : 'Métricas de Control'}</h3>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 ${isSignal ? 'text-red-500' : 'text-[#1978e5]'}`}>
                                <path d="M15.5 2A1.5 1.5 0 0014 3.5v13a1.5 1.5 0 001.5 1.5h1a1.5 1.5 0 001.5-1.5v-13A1.5 1.5 0 0016.5 2h-1zM9.5 6A1.5 1.5 0 008 7.5v9A1.5 1.5 0 009.5 18h1a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0010.5 6h-1zM3.5 10A1.5 1.5 0 002 11.5v5A1.5 1.5 0 003.5 18h1A1.5 1.5 0 006 16.5v-5A1.5 1.5 0 004.5 10h-1z" />
                            </svg>
                        </div>

                        {/* Harmony Gauge */}
                        <div className="space-y-3">
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] uppercase font-bold tracking-tighter text-slate-500">{isSignal ? 'MODO_SIGILO' : 'Nivel de Armonía'}</span>
                                <span className={`text-xl font-black ${isSignal ? 'text-red-500' : 'text-[#1978e5]'}`}>{isSignal ? 'ACTIVO' : '98.4%'}</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                <div className={`h-full transition-all duration-1000 ${isSignal ? 'bg-red-600 shadow-[0_0_10px_red]' : 'bg-[#1978e5] shadow-[0_0_10px_#1978e5]'}`} style={{ width: isSignal ? "100%" : "98.4%" }}></div>
                            </div>
                            <p className={`text-[10px] font-mono ${isSignal ? 'text-red-500/80 animate-pulse' : 'text-[#1978e5]/60'}`}>{isSignal ? 'CANAL_ZERO :: SINCRONIZADO' : '+1.2% ESTABILIDAD INCREMENTAL'}</p>
                        </div>

                        {/* Network Status */}
                        <div className="space-y-3 pt-4 border-t border-[#243447]/50">
                            <div className="flex justify-between items-end">
                                <span className="text-[10px] uppercase font-bold tracking-tighter text-slate-500">{isSignal ? 'RESISTENCIA' : 'Estado de la Red'}</span>
                                <span className={`text-sm font-bold uppercase ${isSignal ? 'text-red-500 animate-pulse' : 'text-emerald-500'}`}>{isSignal ? 'COMPROMETIDA' : 'Estable'}</span>
                            </div>
                            <div className="flex gap-1 h-8 items-end">
                                {bars.map((h, i) => (
                                    <div key={i} className={`w-2 rounded-t ${isSignal ? 'bg-red-500' : 'bg-[#1978e5]'}`} style={{ height: `${h}%`, opacity: 0.2 + (i / bars.length) * 0.8 }}></div>
                                ))}
                            </div>
                        </div>

                        {/* Conduct Directives */}
                        <div className="space-y-2 pt-4 border-t border-[#243447]/50">
                            <span className="text-[10px] uppercase font-bold tracking-tighter text-slate-500 block mb-3">Directivas de Conducta</span>
                            <div className="flex items-center gap-3 bg-[#111821] p-2 rounded border border-red-500/30">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-red-500 animate-pulse">
                                    <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.345 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                                </svg>
                                <span className="text-[11px] font-medium text-red-400">⚠ 47 Hackeos Bloqueados Hoy</span>
                            </div>
                            <div className="flex items-center gap-3 bg-[#111821] p-2 rounded border border-[#243447]/50">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-amber-500">
                                    <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.345 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                                </svg>
                                <span className="text-[11px] font-medium">Revisión de Lealtad Pendiente</span>
                            </div>
                            <div className="flex items-center gap-3 bg-[#111821] p-2 rounded border border-[#243447]/50">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#1978e5]">
                                    <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                                </svg>
                                <span className="text-[11px] font-medium">Protocolo 7B: Activo</span>
                            </div>
                            <div className="flex items-center gap-3 bg-[#111821] p-2 rounded border border-[#243447]/50">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#1978e5]">
                                    <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                                </svg>
                                <span className="text-[11px] font-medium">Firewall OMEGA: Reforzado</span>
                            </div>
                        </div>

                        {/* Philosophical Quote */}
                        <div className="pt-4 border-t border-[#243447]/50">
                            <p className="text-[9px] text-[#1978e5]/50 font-mono italic text-center leading-relaxed">"No quieras ser demasiado listo. El Orden ama a quienes no están interesados en saber."</p>
                        </div>
                    </div>

                    {/* OBEDECER Button */}
                    <div className="mt-auto pt-6">
                        <button
                            onClick={handleAction}
                            disabled={isScanning || isVerifying}
                            className={`w-full text-white font-black py-6 rounded-xl flex flex-col items-center justify-center gap-1 shadow-lg transition-all active:scale-95 group relative overflow-hidden ${isSignal ? 'bg-black border border-red-500 shadow-red-500/20' : (isVerifying ? 'bg-emerald-600 shadow-emerald-500/40' : 'bg-red-600 hover:bg-red-600/90 shadow-red-600/20')} ${isScanning ? 'cursor-wait' : ''}`}
                        >
                            {/* Laser Scan Overlay */}
                            {isScanning && (
                                <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
                                    <div className="absolute left-0 right-0 h-[2px] bg-red-400 shadow-[0_0_15px_rgba(239,68,68,0.8)] animate-[laser-scan_1.5s_linear_infinite]"></div>
                                    <div className="absolute inset-0 bg-red-500/5 animate-pulse"></div>
                                </div>
                            )}

                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>

                            <span className="text-xs tracking-[0.4em] uppercase opacity-70">
                                {isScanning ? 'BIO_METRÍA' : (isVerifying ? 'PROCESANDO' : (isSignal ? 'VOLVER AL' : 'Mandato Supremo'))}
                            </span>

                            <h2 className={`text-3xl tracking-tighter transition-all ${isVerifying ? 'animate-[text-corrupt_1.2s_infinite_step-end]' : ''}`}>
                                {isScanning ? 'ESCANEANDO' : (isVerifying ? 'VERIFICANDO' : (isSignal ? 'TABLERO' : 'OBEDECER'))}
                            </h2>

                            <div className="relative mt-2">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-10 h-10 transition-transform ${isSignal ? 'text-red-500' : (isVerifying ? 'text-white' : 'opacity-50 group-hover:scale-110')} ${isScanning ? 'animate-pulse text-red-400' : ''}`}>
                                    <path fillRule="evenodd" d="M12 3.75a6.715 6.715 0 00-3.722 1.118.75.75 0 11-.828-1.25 8.25 8.25 0 0112.8 6.883c0 3.014-.574 5.897-1.62 8.543a.75.75 0 01-1.395-.551A21.69 21.69 0 0018.75 10.5 6.75 6.75 0 0012 3.75zM6.157 5.739a.75.75 0 01.21 1.04A6.715 6.715 0 005.25 10.5c0 1.613-.463 3.12-1.265 4.393a.75.75 0 01-1.27-.8A6.715 6.715 0 003.75 10.5c0-1.68.503-3.246 1.367-4.55a.75.75 0 011.04-.211zM12 7.5a3 3 0 00-3 3c0 3.1-1.176 5.927-3.105 8.056a.75.75 0 11-1.112-1.008A10.459 10.459 0 007.5 10.5a4.5 4.5 0 119 0 17.93 17.93 0 01-.746 5.09.75.75 0 01-1.436-.431c.424-1.413.682-2.942.682-4.659a3 3 0 00-3-3z" clipRule="evenodd" />
                                </svg>
                                {isScanning && (
                                    <div className="absolute inset-0 bg-red-500/20 blur-md rounded-full animate-ping"></div>
                                )}
                            </div>
                        </button>
                    </div>
                </aside>

                {/* Main Content */}
                <section className="flex-1 flex flex-col gap-6 order-1 lg:order-2">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                        <div>
                            <span className={`text-xs font-mono mb-1 block ${isSignal ? 'text-red-500 italic' : 'text-[#1978e5]'}`}>{isSignal ? 'SISTEMA_RECOMPROMETIDO / FILTRADOS' : 'SISTEMA_CENTRAL / RECURSOS'}</span>
                            <h1 className="text-4xl font-black uppercase tracking-tighter">{isSignal ? 'INTELIGENCIA FILTRADA' : 'Portal de Recursos y Directivas'}</h1>
                        </div>
                    </div>

                    {/* Broadcast Monitor */}
                    <div className="relative aspect-video lg:aspect-[21/9] bg-black rounded-xl border border-[#243447] overflow-hidden group">
                        <div className="absolute inset-0 z-10 opacity-30 pointer-events-none" style={{ background: "linear-gradient(to bottom, rgba(18,16,16,0) 50%, rgba(0,0,0,0.25) 50%), linear-gradient(90deg, rgba(255,0,0,0.06), rgba(0,255,0,0.02), rgba(0,0,255,0.06))", backgroundSize: "100% 4px, 3px 100%" }}></div>
                        <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-red-600/80 text-[10px] text-white px-2 py-0.5 rounded uppercase font-bold animate-pulse">
                            <span className="w-1.5 h-1.5 rounded-full bg-white"></span> {isSignal ? 'RED_PIRATA_ACTIVA' : 'Transmisión en Vivo'}
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-6 z-20 bg-gradient-to-t from-black to-transparent">
                            <p className={`font-mono text-xs mb-1 tracking-widest uppercase ${isSignal ? 'text-red-500' : 'text-[#1978e5]'}`}>{isSignal ? 'CANAL_ZERO — LA VERDAD' : 'Canal de Unidad 01 — TRANSMISIÓN OFICIAL'}</p>
                            <h2 className="text-2xl font-bold uppercase tracking-tight text-white italic">{isSignal ? '"LA ARMONÍA ES UNA MENTIRA. EL SILENCIO ES TU PRISIÓN."' : '"No cuestiones. No pienses. Obedece. El Orden ya decidió por ti."'}</h2>
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center bg-zinc-900 overflow-hidden">
                            <img className={`w-full h-full object-cover transition-all duration-700 ${isSignal ? 'opacity-40 grayscale-0 sepia-[0.3]' : 'opacity-60 grayscale hover:grayscale-0'}`} alt="Vintage TV" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDqYsbAiSdw7_V2vy74-6Cm5tl-MV66Ht_BXZ--IQ1mC-ri4runSSD2uK3wKXQcxeWKSOk1XNdgzM9vXgz0D7PVCPIWLWWgPZVg2LhuNowFax_17dAi6faovAXKVCklLHQGPDaj2dxYD1tUaVWwFJoJIDormdibwv_mc3zLxZ4J7srO0KKuAmCB-UDystFqhYp22pZlEvuNBNcH7AvgDHSMMv7gUME8BSR7Sb1Pn4uw7SyR9Dbcwoo2EJaOMirMJtAPx8JMM7wlYkg" />
                        </div>
                    </div>

                    {/* Resource Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {resources.map((res, i) => (
                            <div key={i} className={`border p-5 rounded-lg group transition-all relative overflow-hidden transition-colors ${isSignal ? 'bg-black border-red-500/30 hover:border-red-500' : 'bg-[#111821]/40 border-[#243447] hover:border-[#1978e5]/50'} ${!res.accessible ? "opacity-50" : ""}`}>
                                {res.accessible && (
                                    <div className={`absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity ${isSignal ? 'text-red-500' : 'text-[#1978e5]'}`}>
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                            <path d="M10.75 2.75a.75.75 0 00-1.5 0v8.614L6.295 8.235a.75.75 0 10-1.09 1.03l4.25 4.5a.75.75 0 001.09 0l4.25-4.5a.75.75 0 00-1.09-1.03l-2.955 3.129V2.75z" />
                                            <path d="M3.5 12.75a.75.75 0 00-1.5 0v2.5A2.75 2.75 0 004.75 18h10.5A2.75 2.75 0 0018 15.25v-2.5a.75.75 0 00-1.5 0v2.5c0 .69-.56 1.25-1.25 1.25H4.75c-.69 0-1.25-.56-1.25-1.25v-2.5z" />
                                        </svg>
                                    </div>
                                )}
                                <div className="flex items-start gap-4 mb-4">
                                    <div className={`w-12 h-12 rounded flex items-center justify-center transition-colors ${res.accessible ? (isSignal ? "bg-red-500/10 border border-red-500/20 text-red-500" : "bg-[#1978e5]/10 border border-[#1978e5]/20 text-[#1978e5]") : "bg-slate-800/50 text-slate-600"}`}>
                                        {res.icon || <span className="italic font-mono text-xs">LOCK</span>}
                                    </div>
                                    <div>
                                        <h4 className={`font-bold text-sm uppercase tracking-tight ${!res.accessible ? "text-slate-600" : ""}`}>{res.title}</h4>
                                        <p className={`text-[10px] font-mono mt-1 uppercase ${!res.accessible ? "text-slate-700" : "text-slate-500"}`}>REF: {res.ref}</p>
                                    </div>
                                </div>
                                <p className={`text-xs mb-4 line-clamp-2 ${!res.accessible ? "text-slate-700" : "text-slate-400"}`}>{res.description}</p>
                                <div className="flex items-center justify-between">
                                    {res.badge ? (
                                        <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase border ${res.badgeColor === "danger" ? "bg-red-600/10 text-red-500 border-red-600/20" : "bg-[#1978e5]/10 text-[#1978e5] border-[#1978e5]/20"
                                            }`}>{res.badge}</span>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-slate-700">
                                            <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                                        </svg>
                                    )}
                                    {res.accessible ? (
                                        <button className={`text-[10px] font-black uppercase tracking-widest hover:underline underline-offset-4 ${isSignal ? 'text-red-500' : 'text-[#1978e5]'}`}>{isSignal ? 'DESCARGAR' : 'Acceder'}</button>
                                    ) : (
                                        <span className="text-[10px] font-black uppercase text-slate-700">BLOQUEADO</span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className={`mt-auto border-t px-6 py-4 flex flex-wrap justify-between items-center gap-4 text-[10px] font-mono uppercase transition-colors ${isSignal ? 'bg-black border-red-500/30 text-red-500/60' : 'bg-[#0a0a0c] border-[#243447] text-slate-500'}`}>
                <div className="flex gap-6">
                    <span className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${isSignal ? 'bg-red-500 shadow-[0_0_5px_red]' : 'bg-[#1978e5]'}`}></span>
                        {isSignal ? 'SHERWOOD: CANAL_ZERO_ESTABLE' : 'PROTOCOLO_7B: FASES_ACTIVAS'}
                    </span>
                    <span className="hidden md:flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isSignal ? 'bg-white' : 'bg-red-500'}`}></span>
                        {isSignal ? 'VERDAD: SIN_CENSURA' : 'FIREWALL_OMEGA: 47 ATAQUES BLOQUEADOS'}
                    </span>
                </div>
                <div className="text-right">
                    <span>{isSignal ? 'USER: SHERWOOD_ADMIN' : 'TERMINAL ID: 77-B-NODE_VIGILANCIA'}</span>
                    <span className="ml-4 opacity-50">{isSignal ? '© LIBERTAD TOTAL — LA ARMONÍA ES UNA PRISIÓN' : '© EL ORDEN — VIGILANCIA ES CUIDADO, SILENCIO ES FUERZA'}</span>
                </div>
            </footer>
        </div>
    );
}
