"use client";

import { useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import { CRTOverlay } from "../../components/common/CRTOverlay";
import { Manifesto } from "../../components/sherwood/Manifesto";
import { Discography } from "../../components/sherwood/Discography";
import { LiveGallery } from "../../components/sherwood/LiveGallery";

export default function SherwoodPage() {
    const { setTheme } = useTheme();

    useEffect(() => {
        setTheme("sherwood");
    }, [setTheme]);

    return (
        <div className="min-h-screen bg-sherwood-bg text-sherwood-text font-sans relative overflow-hidden">
            <CRTOverlay />

            {/* Background with texture */}
            <div className="fixed inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay z-0" />

            {/* Hero / Intro */}
            <header className="relative z-10 pt-32 pb-16 px-8 text-center border-b border-white/10">
                <h1 className="text-6xl md:text-[9rem] leading-[0.8] font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 mb-8 animate-[flicker_3s_infinite]">
                    SHERWOOD
                </h1>
                <p className="text-xl md:text-2xl font-mono text-accent-green max-w-2xl mx-auto">
                    &gt; SEÑAL ESTABLECIDA. BIENVENIDO A LA RESISTENCIA.
                </p>
            </header>

            <main className="relative z-10 space-y-0">
                <Manifesto />
                <div className="h-px bg-white/10 w-full" />
                <Discography />
                <div className="h-px bg-white/10 w-full" />
                <LiveGallery />
            </main>

            <footer className="relative z-10 py-12 text-center text-white/30 font-mono text-xs border-t border-white/10">
                <p>NO SOMOS RESPONSABLES DE LO QUE ESCUCHES.</p>
                <p className="mt-2">© 2026 SHERWOOD // CONTRA EL ORDEN</p>
            </footer>
        </div>
    );
}
