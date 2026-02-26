"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";

const navLinks = [
    { label: "INICIO", href: "/" },
    { label: "REGLAS", href: "/reglas" },
    { label: "TERMINAL", href: "/terminal" },
    { label: "ARMONÍA", href: "/armonia" },
    { label: "RECURSOS", href: "/recursos" },
    { label: "DECRETOS", href: "/decretos" },
];

export function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const { theme, setTheme, triggerHack, triggerReveal, showSocialCredit, setShowSocialCredit } = useTheme();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const isSignal = theme === "signal";
    const isSherwood = theme === "sherwood";

    const handleHack = () => {
        if (isSherwood) {
            router.push("/sherwood");
        } else if (isSignal) {
            triggerReveal();
        } else {
            triggerHack();
        }
    };

    return (
        <>
            <header className={`flex items-center justify-between border-b px-4 md:px-20 py-4 backdrop-blur-sm sticky top-0 z-40 transition-colors duration-500 ${isSherwood ? 'border-white/10 bg-black' : isSignal ? 'border-red-500/30 bg-black/90' : 'border-[#1978e5]/30 bg-[#111922]/80'}`}>
                <div
                    className="flex items-center gap-2 md:gap-4 cursor-crosshair group shrink"
                    onClick={() => router.push("/")}
                >
                    <div className={`w-6 h-6 md:w-8 md:h-8 transition-colors flex items-center justify-center shrink-0 ${isSherwood ? 'text-white' : isSignal ? 'text-red-500 animate-pulse' : 'text-[#1978e5] group-hover:text-red-500 group-hover:animate-pulse'}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    </div>
                    <div className="flex flex-col">
                        <h2 className="text-white text-xl font-black leading-tight tracking-[0.2em]">{isSherwood ? 'SHERWOOD_VIVE' : isSignal ? 'SHERWOOD' : 'EL ORDEN'}</h2>
                        <span className={`text-[10px] font-mono tracking-tighter transition-opacity ${isSherwood ? 'text-white/40' : isSignal ? 'text-red-500 opacity-100 italic' : 'text-[#1978e5] opacity-70'}`}>
                            {isSherwood ? 'LIBERTAD_TOTAL' : isSignal ? 'SISTEMA_COMPROMETIDO: 0%' : 'SISTEMA_ESTABLE: 88%'}
                        </span>
                    </div>
                </div>

                <div className="flex flex-1 justify-end gap-8 items-center">
                    <nav className="hidden md:flex items-center gap-9">
                        {navLinks.map((link, i) => {
                            const isActive = pathname === link.href;
                            const hoverColor = i % 2 === 0 ? "hover:text-[#1978e5]" : "hover:text-red-500";
                            return (
                                <a
                                    key={link.href}
                                    className={`text-sm font-bold leading-normal tracking-widest transition-all hover:tracking-[0.2em] cursor-pointer ${isActive
                                        ? (isSignal ? "text-red-500 border-b-2 border-red-500 pb-0.5" : "text-[#1978e5] border-b-2 border-[#1978e5] pb-0.5")
                                        : `text-white hover:text-white ${isSignal ? 'hover:text-red-500' : hoverColor}`
                                        }`}
                                    onClick={() => router.push(link.href)}
                                >
                                    {link.label}
                                </a>
                            );
                        })}
                    </nav>
                    <div className="flex items-center gap-4">
                        {/* Mobile hamburger */}
                        {isSignal && (
                            <button
                                onClick={() => setTheme("orden")}
                                className="hidden lg:flex items-center text-[#1978e5]/60 hover:text-[#1978e5] text-[10px] font-bold tracking-[0.2em] transition-all px-2 py-1 border border-[#1978e5]/20 hover:border-[#1978e5]/40 rounded bg-[#1978e5]/5 mr-2"
                            >
                                [ RESTAURAR ORDEN ]
                            </button>
                        )}
                        <button
                            className="md:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5 group"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle menu"
                        >
                            <span className={`block w-6 h-0.5 transition-all duration-300 ${isSignal ? 'bg-red-500' : 'bg-[#1978e5]'} ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
                            <span className={`block w-6 h-0.5 transition-all duration-300 ${isSignal ? 'bg-red-500' : 'bg-[#1978e5]'} ${mobileMenuOpen ? "opacity-0" : ""}`}></span>
                            <span className={`block w-6 h-0.5 transition-all duration-300 ${isSignal ? 'bg-red-500' : 'bg-[#1978e5]'} ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
                        </button>
                        <button
                            onClick={handleHack}
                            className={`relative group flex min-w-[100px] md:min-w-[160px] cursor-pointer items-center justify-center overflow-hidden rounded h-10 md:h-12 px-2 md:px-4 text-white text-[10px] md:text-sm font-black leading-tight md:leading-normal tracking-[0.1em] transition-all active:scale-95 bg-red-600 hover:bg-red-700`}
                        >
                            <span className="animate-pulse text-center block md:hidden whitespace-normal">
                                {isSignal ? 'LIBERAR' : 'VULNERAR\nSISTEMA'}
                            </span>
                            <span className="animate-pulse hidden md:block">
                                {isSignal ? 'LIBERAR' : 'VULNERAR SISTEMA'}
                            </span>
                        </button>
                        <div
                            className={`hidden md:block bg-center bg-no-repeat aspect-square bg-cover rounded border-2 w-10 h-10 transition-all cursor-pointer ${isSignal ? 'border-red-500 grayscale-0 shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'border-[#1978e5]/50 grayscale hover:grayscale-0'}`}
                            style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDhVSBQrB9TrsGA_ZUZBLill3FjXpeFSaP96WBUZEJ2v7GpfHX6WZZweXB92vy5OJAcfbIX_L4ZsozIOhUkpDssiE3vD2DiZdaba9DhP2SaoklX1fDZ26--y0q76pn78RvXDqiLgv9l4WfPIdyAtofNhpusru3Wt92AIPPpJy2LeH2LnCz6A5Kvx9Mo33m5L1MvdfLuMeqBjAM7XSewQ8f9kVWNQgrVxI9gPHmHTwIDn9hnagIdvGH0BZ6NGVId2XVvdYKxzvkR32g")` }}
                            onClick={() => setShowSocialCredit(!showSocialCredit)}
                        ></div>
                    </div>
                </div>
            </header >

            {/* Mobile Menu Overlay */}
            < div className={`fixed inset-0 z-50 transition-all duration-500 ease-in-out ${mobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"} pointer-events-auto md:hidden overflow-hidden`
            }>
                <div className={`absolute inset-0 transition-colors duration-500 ${isSherwood ? 'bg-black' : isSignal ? 'bg-[#0d1117]' : 'bg-[#111922]'}`}></div>

                {/* Visual Effects */}
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, #243447 2px, transparent 2px)", backgroundSize: "30px 30px" }}></div>
                <div className="absolute inset-0 crt-overlay opacity-30 pointer-events-none"></div>
                <div className="fixed top-0 w-full h-[120px] bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent animate-scanline pointer-events-none z-10"></div>

                <div className="relative h-full flex flex-col p-6 pt-24 z-20">
                    {/* Header in Menu */}
                    <div className="flex items-center justify-between mb-12 border-b border-white/5 pb-6">
                        <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 ${isSherwood ? 'text-white' : isSignal ? 'text-red-500 animate-pulse' : 'text-[#1978e5]'}`}>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                            </div>
                            <div>
                                <h3 className="text-white text-lg font-black tracking-[0.2em]">{isSherwood ? 'SHERWOOD' : isSignal ? 'S_SIGNAL' : 'EL ORDEN'}</h3>
                                <p className="text-[8px] font-mono text-white/30 uppercase tracking-widest">{isSignal ? 'CANAL_ZERO_INTERCEPTADO' : 'SISTEMA_CENTRAL_ACTIVO'}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setMobileMenuOpen(false)}
                            className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 hover:bg-white/5 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5 text-white/60">
                                <path d="M18 6L6 18M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex flex-col gap-1 flex-1 overflow-y-auto">
                        {navLinks.map((link, i) => {
                            const isActive = pathname === link.href;
                            return (
                                <a
                                    key={link.href}
                                    className={`group flex items-center justify-between py-4 border-b border-white/5 transition-all text-xl font-black italic tracking-widest ${isActive ? (isSignal ? "text-red-500" : "text-[#1978e5]") : "text-white hover:text-white"}`}
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        router.push(link.href);
                                    }}
                                >
                                    <span>{link.label}</span>
                                    <span className={`text-xs opacity-0 group-hover:opacity-100 transition-opacity font-mono ${isSignal ? 'text-red-500' : 'text-[#1978e5]'}`}>[0{i + 1}]</span>
                                </a>
                            );
                        })}
                    </nav>

                    {/* Footer / Socials */}
                    <div className="mt-auto pt-8 border-t border-white/5">
                        <div className="flex justify-center gap-8 mb-8">
                            <a href="#" className="text-white/40 hover:text-red-500 transition-colors">
                                <span className="text-[10px] font-mono font-bold tracking-[0.2em]">INSTAGRAM</span>
                            </a>
                            <a href="#" className="text-white/40 hover:text-red-500 transition-colors">
                                <span className="text-[10px] font-mono font-bold tracking-[0.2em]">YOUTUBE</span>
                            </a>
                            <a href="#" className="text-white/40 hover:text-red-500 transition-colors">
                                <span className="text-[10px] font-mono font-bold tracking-[0.2em]">DISCORD</span>
                            </a>
                        </div>
                        {isSignal && (
                            <button
                                onClick={() => {
                                    setMobileMenuOpen(false);
                                    setTheme("orden");
                                }}
                                className="w-full mb-3 rounded h-12 text-white/40 text-[10px] font-bold tracking-[0.3em] border border-white/10 hover:bg-white/5 transition-all"
                            >
                                [ RESTAURAR ORDEN ]
                            </button>
                        )}

                        <button
                            onClick={() => {
                                setMobileMenuOpen(false);
                                handleHack();
                            }}
                            className={`w-full rounded h-16 text-white text-lg font-black tracking-[0.2em] transition-all active:scale-[0.98] animate-pulse border-2 ${isSherwood ? 'bg-white text-black border-white' : 'bg-red-600 border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.3)]'}`}
                        >
                            {isSherwood ? 'ENTRAR' : isSignal ? 'LIBERAR' : 'VULNERAR SISTEMA'}
                        </button>

                        <p className="text-[8px] text-center mt-6 font-mono text-white/20 uppercase tracking-[0.4em]">
                            {isSherwood ? 'SHERWOOD :: TERRITORIO_LIBRE' : isSignal ? 'ERROR: CONEXIÓN_PROHIBIDA' : 'EL ORDEN :: CUMPLIMIENTO_OBLIGATORIO'}
                        </p>
                    </div>
                </div>
            </div >
        </>
    );
}
