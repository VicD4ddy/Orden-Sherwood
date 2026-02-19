"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { useTheme } from "@/context/ThemeContext";

const deviationEvents = [
    { id: "⚠ HACK-01", time: "14:23:58", text: "INTRUSIÓN EN PROGRESO: Señal pirata detectada en frecuencia 77.3 MHz. Transmisión encriptada con firma 'SHERWOOD'. Firewall perimetral activado.", type: "critical", tags: ["Hackeo", "Prioridad Máxima"] },
    { id: "ORD-ID: 4421-Y", time: "14:22:01", text: "Pensamiento no armónico detectado en Sector 04. Ciudadano violó Regla #1: 'No quieras ser demasiado listo.' Discrepancia verbal: 12%.", type: "critical", tags: ["Critico", "Seguimiento"] },
    { id: "PROTO-7B", time: "14:20:30", text: "PROTOCOLO 7B — Fase 2: Viralización Trivial ejecutándose. Contenido artístico redirigido a canales de entretenimiento superficial.", type: "info" },
    { id: "ORD-ID: 9910-K", time: "14:19:45", text: "Reunión no programada de ciudadanos (3). Regla #3 violada: 'Mantente visible.' Dispersión ejecutada con éxito. Créditos sociales: -25.", type: "info" },
    { id: "⚠ HACK-02", time: "14:17:00", text: "EXPLOIT DETECTADO: Intento de inyección en nodo de vigilancia SEC-09. Paquetes maliciosos neutralizados. Contraataque automático desplegado.", type: "critical", tags: ["Ciberataque", "Neutralizado"] },
    { id: "NODE_77", time: "14:15:30", text: "Interferencia en señal de transmisión Sector 09. Mensaje parcial decodificado: '...no pueden silenciarnos...' — CONTENIDO SUBVERSIVO CLASIFICADO.", type: "critical" },
    { id: "SYSTEM", time: "14:12:15", text: "Regla #4 aplicada: 'Sonríe en público. La felicidad colectiva es más importante que tu estado de ánimo individual.' Índice emocional: 96.8%.", type: "info" },
    { id: "SYSTEM", time: "14:10:12", text: "Recalibración de sensores de retina completada. 'Mantente visible. No hay nada que temer si no tienes nada que ocultar.'", type: "info" },
    { id: "⚠ HACK-03", time: "14:05:00", text: "BRECHA EN FIREWALL: Puerto 8080 comprometido durante 0.3 segundos. Datos de ciudadanos expuestos brevemente. Parche de emergencia aplicado.", type: "critical", tags: ["Brecha", "Contenido"] },
    { id: "ORD-ID: 1102-Z", time: "13:58:22", text: "Regla #5: 'Reporta lo inusual. El silencio es complicidad.' Ciudadano delata vecino por escuchar música prohibida. Créditos sociales: +10.", type: "info" },
];

const feeds = [
    { sector: "SEC-01 PLAZA CENTRAL", status: "active", color: "red-500" },
    { sector: "SEC-09 BLOQUE RESIDENCIAL", status: "lost", color: "[#1978e5]/40" },
    { sector: "SEC-12 REEDUCACIÓN", status: "locked", color: "[#1978e5]" },
];

export default function ArmoniaPage() {
    const router = useRouter();
    const { theme } = useTheme();
    const [clock, setClock] = useState("14:23:45 UTC");

    const isCompromised = theme === "signal" || theme === "sherwood";
    const isSignal = theme === "signal";
    const isSherwood = theme === "sherwood";
    const accentColor = isCompromised ? "#dc2626" : "#1978e5";
    const accentTailwind = isCompromised ? "red-600" : "[#1978e5]";

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const dateStr = now.toISOString().slice(0, 10);
            const timeStr = now.toLocaleTimeString("es-ES", { hour12: false });
            setClock(`${dateStr} ${timeStr} UTC`);
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`text-white font-inter overflow-hidden h-screen flex flex-col selection:bg-red-500/30 transition-colors duration-700 ${isCompromised ? 'bg-[#0d1117]' : 'bg-[#050505]'}`}>
            {/* Grid pattern overlay */}
            <div className="fixed inset-0 pointer-events-none" style={{ backgroundImage: `radial-gradient(circle, ${accentColor} 1px, transparent 1px)`, backgroundSize: "30px 30px", opacity: 0.05 }}></div>

            {/* Navigation */}
            <Navbar />

            {/* Main Content */}
            <main className="flex-1 flex overflow-hidden p-4 gap-4 relative z-10">
                {/* Left Sidebar: Feeds */}
                <div className="w-80 hidden lg:flex flex-col gap-4 overflow-y-auto">
                    {/* Title */}
                    <div className={`p-4 rounded-t relative transition-colors ${isCompromised ? 'bg-black/60' : 'bg-[#111821]'}`} style={{ border: `1px solid ${isCompromised ? 'rgba(220,38,38,0.3)' : 'rgba(25,120,229,0.2)'}` }}>
                        <div className={`absolute top-[-1px] left-[-1px] w-[10px] h-[10px] border-t-2 border-l-2 ${isSignal ? 'border-red-600' : 'border-[#1978e5]'}`}></div>
                        <div className={`absolute top-[-1px] right-[-1px] w-[10px] h-[10px] border-t-2 border-r-2 ${isSignal ? 'border-red-600' : 'border-[#1978e5]'}`}></div>
                        <h1 className={`${isSignal ? 'text-red-500' : 'text-[#1978e5]'} text-xs font-black uppercase tracking-widest mb-1`}>
                            {isSignal ? 'FRECUENCIAS DE RESISTENCIA' : 'Monitor de Armonía de Pensamiento'}
                        </h1>
                        <div className="flex justify-between items-center text-[10px] font-mono text-white/50">
                            <span>{isSignal ? 'DIFUNDIENDO' : 'VIGILANDO'}</span>
                            <span className={isSignal ? 'text-red-500' : 'text-[#1978e5]'}>{isSignal ? '1.6% DISIDENCIA' : '98.4% COHESIÓN'}</span>
                        </div>
                        <div className="w-full h-1 bg-white/5 mt-2 rounded-full overflow-hidden">
                            <div className={`${isSignal ? 'bg-red-600' : 'bg-[#1978e5]'} h-full transition-all duration-1000`} style={{ width: isSignal ? "100%" : "98.4%" }}></div>
                        </div>
                    </div>

                    {/* Video Feeds */}
                    {feeds.map((feed, i) => (
                        <div key={i} className={`rounded aspect-video relative group overflow-hidden transition-colors ${isSignal ? 'bg-red-900/10' : 'bg-black/40'}`} style={{ border: `1px solid ${isSignal ? 'rgba(220,38,38,0.2)' : 'rgba(25,120,229,0.2)'}` }}>
                            <div className={`absolute top-[-1px] left-[-1px] w-[10px] h-[10px] border-t-2 border-l-2 ${isSignal ? 'border-red-600' : 'border-[#1978e5]'} z-30`}></div>
                            <div className="absolute top-2 left-2 z-20 flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${feed.status === "active" ? (isSignal ? "bg-red-500 animate-pulse shadow-[0_0_8px_#ef4444]" : "bg-red-500 animate-pulse") : feed.status === "locked" ? (isSignal ? "bg-red-500/40" : "bg-[#1978e5] animate-pulse") : "bg-[#1978e5]/40"}`}></span>
                                <span className={`text-[10px] font-bold ${feed.status === "lost" ? "text-white/60" : "text-white"}`}>{isSignal ? feed.sector.replace('SEC', 'SHRD') : feed.sector}</span>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-br from-[#111821] to-[#0a0c10]"></div>
                            {feed.status === "lost" && (
                                <div className="absolute inset-0 flex items-center justify-center bg-zinc-900">
                                    <span className="text-white/10 text-[10px] font-mono tracking-widest">SIGNAL LOST</span>
                                </div>
                            )}
                            {feed.status === "locked" && (
                                <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-white/20">
                                        <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                                    </svg>
                                </div>
                            )}
                            {feed.status === "active" && (
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-[#1978e5]">
                                        <path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 18.75l-2.69-2.69V7.94l2.69-2.69c.944-.945 2.56-.276 2.56 1.06v11.38c0 1.336-1.616 2.005-2.56 1.06z" />
                                    </svg>
                                </div>
                            )}
                        </div>
                    ))}

                    <button className={`w-full py-3 text-white text-[10px] font-black uppercase tracking-widest rounded transition-all mt-auto shadow-lg hover:scale-[1.02] active:scale-95 ${isSignal ? 'bg-red-600 shadow-red-600/20' : 'bg-[#1978e5] hover:bg-[#1978e5]/90'}`}>
                        {isSignal ? 'ROMPE EL SILENCIO' : 'Intervención Inmediata'}
                    </button>
                </div>

                {/* Center: Citizen Tracking Radar */}
                <div className="flex-1 flex flex-col gap-4">
                    <div className={`flex-1 rounded flex flex-col relative overflow-hidden transition-colors ${isSignal ? 'bg-black/60 shadow-inner' : 'bg-[#111821]'}`} style={{ border: `1px solid ${isSignal ? 'rgba(220,38,38,0.4)' : 'rgba(25,120,229,0.2)'}` }}>
                        <div className={`absolute top-[-1px] left-[-1px] w-[10px] h-[10px] border-t-2 border-l-2 ${isSignal ? 'border-red-600' : 'border-[#1978e5]'}`}></div>
                        <div className={`absolute top-[-1px] right-[-1px] w-[10px] h-[10px] border-t-2 border-r-2 ${isSignal ? 'border-red-600' : 'border-[#1978e5]'}`}></div>
                        <div className={`absolute bottom-[-1px] left-[-1px] w-[10px] h-[10px] border-b-2 border-l-2 ${isSignal ? 'border-red-600' : 'border-[#1978e5]'}`}></div>
                        <div className={`absolute bottom-[-1px] right-[-1px] w-[10px] h-[10px] border-b-2 border-r-2 ${isSignal ? 'border-red-600' : 'border-[#1978e5]'}`}></div>

                        <div className={`p-4 border-b flex justify-between items-center backdrop-blur shrink-0 ${isSignal ? 'border-red-500/20 bg-black/40' : 'border-[#1978e5]/10 bg-[#111821]/50'}`}>
                            <div className="flex items-center gap-2">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 ${isSignal ? 'text-red-500' : 'text-[#1978e5]'}`}>
                                    <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.274 1.765 11.307 11.307 0 00.757.433l.04.02.01.005.004.002h.001zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
                                </svg>
                                <h3 className="text-xs font-bold uppercase tracking-widest">{isSignal ? 'FRECUENCIAS ACTIVAS' : 'Rastreo de Ciudadanos Activo'}</h3>
                            </div>
                            <div className="flex gap-4 text-[10px] font-mono text-white/40">
                                <span className="flex items-center gap-1"><span className={`w-2 h-2 rounded-full ${isSignal ? 'bg-red-500 shadow-[0_0_5px_red]' : 'bg-[#1978e5]'}`}></span> {isSignal ? 'SHERWOOD' : 'NOMINAL'}</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-red-500"></span> {isSignal ? 'EL ORDEN' : 'DESVIACIÓN'}</span>
                            </div>
                        </div>

                        {/* Radar Map */}
                        <div className="flex-1 relative bg-black/40 overflow-hidden">
                            {/* Coordinate markers */}
                            <div className="absolute top-4 left-4 font-mono text-[9px] text-[#1978e5]/60">
                                LAT: 40.7128<br />LNG: -74.0060
                            </div>

                            {/* Concentric circles */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className={`w-96 h-96 rounded-full border flex items-center justify-center ${isSignal ? 'border-red-500/10' : 'border-[#1978e5]/20'}`}>
                                    <div className={`w-64 h-64 rounded-full border flex items-center justify-center ${isSignal ? 'border-red-500/20' : 'border-[#1978e5]/40'}`}>
                                        <div className={`w-32 h-32 rounded-full border flex items-center justify-center ${isSignal ? 'border-red-500/40 animate-pulse' : 'border-[#1978e5]/60'}`}>
                                            <div className={`w-1 h-1 rounded-full shadow-[0_0_10px_currentColor] ${isSignal ? 'bg-red-500 text-red-500' : 'bg-[#1978e5] text-[#1978e5]'}`}></div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Heatmap blobs */}
                            <div className="absolute top-1/3 left-1/4 w-24 h-24 bg-[#1978e5]/20 rounded-full blur-xl animate-pulse"></div>
                            <div className="absolute bottom-1/4 right-1/3 w-32 h-32 bg-[#1978e5]/10 rounded-full blur-2xl"></div>
                            <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-red-500/20 rounded-full blur-xl animate-pulse"></div>

                            {/* Citizens */}
                            <div className="absolute top-[45%] left-[30%]">
                                <div className="w-2 h-2 rounded-full bg-[#1978e5] shadow-[0_0_8px_#1978e5]"></div>
                                <div className="absolute -top-6 -left-2 bg-black/80 border border-[#1978e5]/40 px-1 text-[8px] font-mono whitespace-nowrap">ORD-ID: 8829-X</div>
                            </div>
                            <div className="absolute bottom-[35%] right-[40%]">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-red-500">
                                    <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.345 0-2.189-1.458-1.515-2.625L8.485 2.495z" clipRule="evenodd" />
                                </svg>
                                <div className="absolute -top-6 -left-2 bg-red-500/80 border border-red-500 px-1 text-[8px] font-mono whitespace-nowrap text-white">ANOMALY: 4.2%</div>
                            </div>
                        </div>

                        {/* Telemetry footer */}
                        <div className="h-10 bg-black/60 border-t border-[#1978e5]/10 flex items-center px-4 gap-8 font-mono text-[10px] text-[#1978e5]/80 shrink-0">
                            <span className="hidden md:flex gap-2">SIGNAL: <span className="text-white">STABLE (9.8 Gbps)</span></span>
                            <span className="hidden md:flex gap-2">ENCRYPTION: <span className="text-white">QUANTUM_L6</span></span>
                            <span className="flex gap-2">NODES: <span className="text-white">2,842 ONLINE</span></span>
                            <div className="ml-auto flex items-center gap-2">
                                <div className="h-2 w-24 bg-white/5 rounded-full">
                                    <div className="h-full w-2/3 bg-[#1978e5] rounded-full"></div>
                                </div>
                                <span>SYNCING...</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar: Event Log */}
                <div className="w-80 hidden xl:flex flex-col gap-4">
                    <div className="bg-[#111821] rounded flex-1 flex flex-col overflow-hidden" style={{ border: "1px solid rgba(25,120,229,0.2)" }}>
                        <div className="absolute top-[-1px] left-[-1px] w-[10px] h-[10px] border-t-2 border-l-2 border-[#1978e5]"></div>
                        <div className={`p-4 border-b backdrop-blur shrink-0 ${isSignal ? 'border-red-500/20 bg-black/40' : 'border-[#1978e5]/10 bg-[#111821]/50'}`}>
                            <h3 className={`text-xs font-bold uppercase tracking-widest flex items-center gap-2 ${isSignal ? 'text-red-500 font-black italic' : 'text-red-500'}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                    <path fillRule="evenodd" d="M10 2c-2.236 0-4.43.18-6.57.524C1.993 2.755 1 4.014 1 5.426v5.148c0 1.413.993 2.67 2.43 2.902 1.168.188 2.352.327 3.55.414.28.02.521.18.642.413l1.713 3.293a.75.75 0 001.33 0l1.713-3.293a.783.783 0 01.642-.413 41.102 41.102 0 003.55-.414c1.437-.231 2.43-1.49 2.43-2.902V5.426c0-1.413-.993-2.67-2.43-2.902A41.289 41.289 0 0010 2zM6.75 6a.75.75 0 000 1.5h6.5a.75.75 0 000-1.5h-6.5zm0 2.5a.75.75 0 000 1.5h3.5a.75.75 0 000-1.5h-3.5z" clipRule="evenodd" />
                                </svg>
                                {isSignal ? 'MENSAJES FILTRADOS (SHERWOOD)' : 'Eventos de Desviación'}
                            </h3>
                        </div>
                        <div className="flex-1 overflow-y-auto p-2 space-y-2 font-mono text-[11px]">
                            {deviationEvents.map((event, i) => (
                                <div key={i} className={`p-2 border-l-2 ${event.type === "critical" ? "border-red-500 bg-red-500/5 hover:bg-red-500/10" : isSignal ? "border-red-500 bg-red-500/10" : "border-[#1978e5] bg-[#1978e5]/5"} transition-colors`}>
                                    <div className={`flex justify-between ${event.type === "critical" ? "text-red-500/80" : isSignal ? "text-red-400" : "text-[#1978e5]/80"} mb-1`}>
                                        <span>{isSignal ? event.id.replace('⚠ HACK', '⚡ RES') : event.id}</span>
                                        <span>{event.time}</span>
                                    </div>
                                    <p className="text-white/80 leading-relaxed uppercase">{event.text}</p>
                                    {event.tags && (
                                        <div className="mt-2 flex gap-2">
                                            {event.tags.map((tag, j) => (
                                                <span key={j} className={j === 0 ? "px-1 bg-red-500 text-black font-black uppercase text-[8px]" : "px-1 border border-red-500 text-red-500 text-[8px]"}>
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                        <div className="p-3 bg-black/40 border-t border-[#1978e5]/10 shrink-0">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-[#1978e5] animate-pulse"></div>
                                <span className="text-[9px] font-mono text-[#1978e5] uppercase">Escaneando red...</span>
                            </div>
                            <div className="flex gap-2">
                                <button className="flex-1 py-1.5 border border-[#1978e5]/40 text-[9px] font-bold uppercase tracking-wider rounded text-[#1978e5] hover:bg-[#1978e5] hover:text-white transition-all">Limpiar Log</button>
                                <button className="flex-1 py-1.5 border border-[#1978e5]/40 text-[9px] font-bold uppercase tracking-wider rounded text-[#1978e5] hover:bg-[#1978e5] hover:text-white transition-all">Exportar</button>
                            </div>
                        </div>
                    </div>

                    {/* Controls Panel */}
                    <div className="bg-[#111821] rounded p-4 flex flex-col gap-3" style={{ border: "1px solid rgba(25,120,229,0.2)" }}>
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] font-black uppercase tracking-widest">Controles OMNI</span>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white/40">
                                <path fillRule="evenodd" d="M7.84 1.804A1 1 0 018.82 1h2.36a1 1 0 01.98.804l.331 1.652a6.993 6.993 0 011.929 1.115l1.598-.54a1 1 0 011.186.447l1.18 2.044a1 1 0 01-.205 1.251l-1.267 1.113a7.047 7.047 0 010 2.228l1.267 1.113a1 1 0 01.206 1.25l-1.18 2.045a1 1 0 01-1.187.447l-1.598-.54a6.993 6.993 0 01-1.929 1.115l-.33 1.652a1 1 0 01-.98.804H8.82a1 1 0 01-.98-.804l-.331-1.652a6.993 6.993 0 01-1.929-1.115l-1.598.54a1 1 0 01-1.186-.447l-1.18-2.044a1 1 0 01.205-1.251l1.267-1.114a7.05 7.05 0 010-2.227L1.821 7.773a1 1 0 01-.206-1.25l1.18-2.045a1 1 0 011.187-.447l1.598.54A6.993 6.993 0 017.51 3.456l.33-1.652zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <button className="flex items-center justify-center gap-2 p-2 bg-[#1978e5]/10 border border-[#1978e5]/20 rounded hover:bg-[#1978e5]/20 transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                                    <path d="M11.983 1.907a.75.75 0 00-1.292-.657l-8.5 9.5A.75.75 0 002.75 12h6.572l-1.305 6.093a.75.75 0 001.292.657l8.5-9.5A.75.75 0 0017.25 8h-6.572l1.305-6.093z" />
                                </svg>
                                <span className="text-[9px] font-black uppercase tracking-widest">Boost Señal</span>
                            </button>
                            <button className="flex items-center justify-center gap-2 p-2 bg-[#111821] border border-white/10 rounded hover:border-[#1978e5]/40 transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                                    <path d="M9.547 3.062A.75.75 0 0110 3.75v12.5a.75.75 0 01-1.264.546L5.203 13.5H2.667a.75.75 0 01-.7-.48A6.985 6.985 0 011.5 10.5c0-.851.152-1.666.43-2.42a.75.75 0 01.7-.58h2.573l3.533-3.296a.75.75 0 01.811-.142zM13.28 7.22a.75.75 0 10-1.06 1.06L13.94 10l-1.72 1.72a.75.75 0 001.06 1.06L15 11.06l1.72 1.72a.75.75 0 101.06-1.06L16.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L15 8.94l-1.72-1.72z" />
                                </svg>
                                <span className="text-[9px] font-black uppercase tracking-widest">Silenciar</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className={`h-8 border-t px-6 flex items-center justify-between text-[10px] font-mono relative z-20 shrink-0 transition-colors ${isSignal ? 'bg-black border-red-500/30 text-red-500/60' : 'bg-[#111821]/90 border-[#1978e5]/20 text-[#1978e5]/60'}`}>
                <div className="flex gap-6">
                    <span>{isSignal ? 'CANAL_ZERO: SHERWOOD_v1.0' : 'THREAD_RUNNING: ARMONIA_CORE_v4.2'}</span>
                    <span className="hidden md:inline">{isSignal ? 'VERDAD: REVELÁNDOSE...' : 'PROTOCOLO_7B: FASES_1-3_ACTIVAS'}</span>
                    <span className={`hidden lg:inline animate-pulse ${isSignal ? 'text-red-400' : 'text-red-500/60'}`}>{isSignal ? 'BAJO_NUESTRO_CONTROL' : 'SEÑALES_PIRATAS_DETECTADAS: 12'}</span>
                </div>
                <div className="flex items-center gap-4">
                    <span className="flex items-center gap-2"><span className={`w-1.5 h-1.5 rounded-full ${isSignal ? 'bg-red-500 animate-ping' : 'bg-green-500'}`}></span> {isSignal ? 'ACCESO_LIBRE' : 'VIGILANCIA_TOTAL'}</span>
                    <span className="text-white font-bold">{clock}</span>
                </div>
            </footer>
        </div>
    );
}
