"use client";

export function OrdenSidebarLeft() {
    return (
        <aside className="border-r border-blue-500/20 p-6 bg-[#0a0f18] flex flex-col gap-6">
            {/* Official Notices */}
            <div>
                <h3 className="text-xs font-bold border-b border-red-500/60 text-red-400 mb-4 pb-1 uppercase tracking-widest">
                    Avisos Oficiales
                </h3>
                <div className="space-y-5">
                    <div className="border-l-2 border-blue-500/30 pl-3">
                        <p className="text-[10px] text-white/40 mb-1 font-mono">08:00 HRS</p>
                        <p className="text-xs text-white/80 leading-tight uppercase">
                            Sector 4 ha sido clausurado para limpieza profunda. No se acerque al perímetro.
                        </p>
                    </div>
                    <div className="border-l-2 border-blue-500/30 pl-3">
                        <p className="text-[10px] text-white/40 mb-1 font-mono">11:30 HRS</p>
                        <p className="text-xs text-white/80 leading-tight uppercase">
                            Raciones de pensamiento asignadas. Consulte su terminal local.
                        </p>
                    </div>
                    <div className="border-l-2 border-red-500 pl-3 bg-red-500/5 py-2">
                        <p className="text-[10px] text-red-400 font-bold mb-1">URGENTE</p>
                        <p className="text-xs text-white/80 leading-tight uppercase">
                            La denuncia ciudadana es obligatoria. El silencio es complicidad.
                        </p>
                    </div>
                </div>
            </div>

            {/* Network Status */}
            <div className="mt-auto">
                <h3 className="text-xs font-bold text-blue-400/60 mb-3 uppercase tracking-widest">Estado de la Red</h3>
                <div className="flex gap-1 mb-2">
                    {[80, 95, 60, 100, 85, 70, 90, 75, 100, 65].map((h, i) => (
                        <div key={i} className="w-2 bg-blue-500/80 rounded-sm" style={{ height: `${h * 0.3}px` }}></div>
                    ))}
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-[10px] text-white/40 uppercase">Estado</span>
                    <span className="text-xs font-bold text-green-400">ESTABLE</span>
                </div>
            </div>

            {/* Conduct Directives */}
            <div>
                <h3 className="text-xs font-bold text-white/40 mb-3 uppercase tracking-widest">Directivas de Conducta</h3>
                <div className="space-y-2">
                    <div className="flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/20 px-3 py-2 rounded">
                        <span className="text-yellow-500 text-xs">⚠</span>
                        <span className="text-xs text-white/70">Revisión de Lealtad Pendiente</span>
                    </div>
                    <div className="flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-3 py-2 rounded">
                        <span className="text-blue-400 text-xs">✓</span>
                        <span className="text-xs text-white/70">Protocolos de Silencio Activos</span>
                    </div>
                </div>
            </div>

            {/* Session ID */}
            <div className="p-3 border border-blue-500/20 bg-black/30 rounded">
                <p className="text-[9px] text-white/30 uppercase mb-1">Identificador de Sesión</p>
                <p className="font-mono text-[11px] text-white/60 break-all">UX-8829-ORD-99</p>
            </div>
        </aside>
    );
}
