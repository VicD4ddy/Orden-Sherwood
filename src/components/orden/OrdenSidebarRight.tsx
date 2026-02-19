"use client";

export function OrdenSidebarRight() {
    return (
        <aside className="border-l border-blue-500/20 p-6 flex flex-col gap-6 bg-[#0a0f18]">
            {/* State Metrics */}
            <div>
                <h3 className="text-[10px] font-bold text-blue-400 mb-4 flex items-center gap-2 uppercase tracking-widest">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path d="M15.5 2A1.5 1.5 0 0014 3.5v13a1.5 1.5 0 001.5 1.5h1a1.5 1.5 0 001.5-1.5v-13A1.5 1.5 0 0016.5 2h-1zM9.5 6A1.5 1.5 0 008 7.5v9A1.5 1.5 0 009.5 18h1a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0010.5 6h-1zM3.5 10A1.5 1.5 0 002 11.5v5A1.5 1.5 0 003.5 18h1A1.5 1.5 0 006 16.5v-5A1.5 1.5 0 004.5 10h-1z" />
                    </svg>
                    Métricas de Estado
                </h3>
                <div className="space-y-4">
                    {/* Compliance Rate */}
                    <div className="bg-blue-900/10 p-3 border border-blue-500/20 rounded">
                        <div className="flex justify-between text-[10px] mb-2">
                            <span className="text-blue-200/60 uppercase">Tasa de Cumplimiento</span>
                            <span className="text-blue-400 font-bold">99.9%</span>
                        </div>
                        <div className="h-1.5 bg-black/40 w-full rounded-full">
                            <div className="h-1.5 bg-blue-500 w-[99.9%] rounded-full shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                        </div>
                    </div>

                    {/* Harmony Index */}
                    <div className="bg-red-900/10 p-3 border border-red-500/20 rounded">
                        <div className="flex justify-between text-[10px] mb-2">
                            <span className="text-red-200/60 uppercase">Índice de Armonía</span>
                            <span className="text-red-400 font-bold">ÓPTIMO</span>
                        </div>
                        <div className="h-1.5 bg-black/40 w-full rounded-full">
                            <div className="h-1.5 bg-red-500 w-[90%] rounded-full shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
                        </div>
                    </div>

                    {/* Social Cohesion */}
                    <div className="bg-green-900/10 p-3 border border-green-500/20 rounded">
                        <div className="flex justify-between text-[10px] mb-2">
                            <span className="text-green-200/60 uppercase">Cohesión Social</span>
                            <span className="text-green-400 font-bold">98.4%</span>
                        </div>
                        <div className="h-1.5 bg-black/40 w-full rounded-full">
                            <div className="h-1.5 bg-green-500 w-[98.4%] rounded-full shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Council Stamp */}
            <div className="flex-grow flex items-center justify-center p-4">
                <div className="p-5 text-center border-2 border-red-500 text-red-500 bg-red-500/5 rounded -rotate-3 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                    <p className="text-[10px] font-black uppercase tracking-widest">Aprobado por</p>
                    <p className="text-2xl font-black leading-none uppercase">El Consejo</p>
                    <p className="text-[8px] mt-1 italic normal-case text-red-400">Propiedad Intelectual de El Orden © 1984-2026</p>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 mt-auto">
                <button className="w-full border border-red-500/60 text-red-400 py-2.5 text-xs font-bold hover:bg-red-500 hover:text-white transition-all flex items-center justify-center gap-2 uppercase tracking-widest rounded">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                    Informar Desviación
                </button>
                <button className="w-full border border-blue-500/30 text-white/30 py-2.5 text-xs font-bold cursor-not-allowed uppercase tracking-widest rounded" disabled>
                    Solicitar Revisión (Deshabilitado)
                </button>
            </div>
        </aside>
    );
}
