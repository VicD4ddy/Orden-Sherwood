"use client";

import { useTheme } from "../../context/ThemeContext";
import { useRouter } from "next/navigation";

export function OrdenHeader() {
    const { theme } = useTheme();
    const router = useRouter();

    if (theme !== "orden") return null;

    return (
        <header className="border-b border-blue-500/30 bg-[#0a0f18] px-6 py-2 flex justify-between items-center sticky top-0 z-40">
            <div className="flex items-center gap-4">
                <div className="w-8 h-8 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-blue-500">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none" />
                    </svg>
                </div>
                <div className="leading-none">
                    <p className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.3em]">Portal Central</p>
                    <h1 className="text-xl font-black tracking-tighter text-white uppercase">
                        EL ORDEN <span className="text-blue-500">ESTABLE</span>
                    </h1>
                </div>
            </div>

            <nav className="hidden md:flex items-center gap-6">
                <button className="text-xs font-bold text-blue-400 hover:text-blue-300 uppercase tracking-widest transition-colors">Directivas</button>
                <button className="text-xs font-bold text-white/50 hover:text-white/80 uppercase tracking-widest transition-colors">Estado</button>
                <button
                    onClick={() => router.push('/reglas')}
                    className="text-xs font-bold text-white/50 hover:text-white/80 uppercase tracking-widest transition-colors"
                >
                    Protocolos
                </button>
            </nav>

            <div className="flex items-center gap-4">
                <div className="hidden md:block text-[10px] text-right font-mono text-white/40">
                    <p>REF: PORTAL_DECRETO_2026_01</p>
                    <p>ESTADO: VIGILANCIA ACTIVA</p>
                </div>
                <div className="relative">
                    <div className="w-9 h-9 rounded-full border-2 border-blue-500/50 bg-blue-900/30 flex items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-blue-400">
                            <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" />
                        </svg>
                    </div>
                    <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full border border-[#0a0f18] animate-pulse"></div>
                </div>
            </div>
        </header>
    );
}
