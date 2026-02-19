"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useTheme } from "@/context/ThemeContext";

const navLinks = [
    { label: "INICIO", href: "/" },
    { label: "TERMINAL", href: "/terminal" },
    { label: "ARMONÍA", href: "/armonia" },
    { label: "RECURSOS", href: "/recursos" },
    { label: "DECRETOS", href: "/decretos" },
];

export function Navbar() {
    const router = useRouter();
    const pathname = usePathname();
    const { theme, triggerHack, triggerReveal } = useTheme();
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
            <header className={`flex items-center justify-between whitespace-nowrap border-b px-6 md:px-20 py-4 backdrop-blur-sm sticky top-0 z-40 transition-colors duration-500 ${isSherwood ? 'border-white/10 bg-black' : isSignal ? 'border-red-500/30 bg-black/90' : 'border-[#1978e5]/30 bg-[#111922]/80'}`}>
                <div
                    className="flex items-center gap-4 cursor-crosshair group"
                    onClick={() => router.push("/")}
                >
                    <div className={`w-8 h-8 transition-colors flex items-center justify-center ${isSherwood ? 'text-white' : isSignal ? 'text-red-500 animate-pulse' : 'text-[#1978e5] group-hover:text-red-500 group-hover:animate-pulse'}`}>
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
                                        : `text-white/70 ${isSignal ? 'hover:text-red-500' : hoverColor}`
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
                            className={`relative group flex min-w-[120px] cursor-pointer items-center justify-center overflow-hidden rounded h-10 px-4 text-white text-sm font-black leading-normal tracking-[0.1em] transition-all active:scale-95 ${isSignal ? 'bg-red-600 hover:bg-red-700' : 'bg-[#1978e5] hover:bg-red-500'}`}
                        >
                            <span className="group-hover:hidden">{isSignal ? 'DESPERTAR' : 'HACKEAR'}</span>
                            <span className="hidden group-hover:block animate-pulse">{isSignal ? 'LIBERAR' : 'RESISTIR'}</span>
                        </button>
                        <div
                            className={`hidden md:block bg-center bg-no-repeat aspect-square bg-cover rounded border-2 w-10 h-10 transition-all cursor-pointer ${isSignal ? 'border-red-500 grayscale-0 shadow-[0_0_10px_rgba(220,38,38,0.5)]' : 'border-[#1978e5]/50 grayscale hover:grayscale-0'}`}
                            style={{ backgroundImage: `url("https://lh3.googleusercontent.com/aida-public/AB6AXuDhVSBQrB9TrsGA_ZUZBLill3FjXpeFSaP96WBUZEJ2v7GpfHX6WZZweXB92vy5OJAcfbIX_L4ZsozIOhUkpDssiE3vD2DiZdaba9DhP2SaoklX1fDZ26--y0q76pn78RvXDqiLgv9l4WfPIdyAtofNhpusru3Wt92AIPPpJy2LeH2LnCz6A5Kvx9Mo33m5L1MvdfLuMeqBjAM7XSewQ8f9kVWNQgrVxI9gPHmHTwIDn9hnagIdvGH0BZ6NGVId2XVvdYKxzvkR32g")` }}
                            onClick={() => router.push("/reglas")}
                        ></div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-30 bg-[#111922]/95 backdrop-blur-md flex flex-col items-center justify-center gap-8 md:hidden">
                    <nav className="flex flex-col items-center gap-6">
                        {navLinks.map((link, i) => {
                            const isActive = pathname === link.href;
                            const hoverColor = i % 2 === 0 ? "hover:text-[#1978e5]" : "hover:text-red-500";
                            return (
                                <a
                                    key={link.href}
                                    className={`text-2xl font-black tracking-[0.3em] transition-colors cursor-pointer ${isActive ? (isSignal ? "text-red-500" : "text-[#1978e5]") : `text-white ${isSignal ? 'hover:text-red-500' : hoverColor}`
                                        }`}
                                    onClick={() => {
                                        setMobileMenuOpen(false);
                                        router.push(link.href);
                                    }}
                                >
                                    {link.label}
                                </a>
                            );
                        })}
                    </nav>
                    <div className="mt-6 flex flex-col items-center gap-4">
                        <button
                            onClick={() => {
                                setMobileMenuOpen(false);
                                handleHack();
                            }}
                            className={`min-w-[200px] rounded h-14 px-8 text-white text-lg font-black tracking-widest transition-all active:scale-95 ${isSherwood ? 'bg-white text-black' : isSignal ? 'bg-red-600 hover:bg-red-700' : 'bg-[#1978e5] hover:bg-red-500'}`}
                        >
                            {isSherwood ? 'ENTRAR' : isSignal ? 'LIBERAR' : 'HACKEAR'}
                        </button>
                        <span className={`text-[10px] font-mono uppercase tracking-widest ${isSherwood ? 'text-white/40' : isSignal ? 'text-red-500' : 'text-[#1978e5]/40'}`}>
                            {isSherwood ? 'SHERWOOD :: TERRITORIO_LIBRE' : isSignal ? 'SHERWOOD :: CONEXIÓN_ESTABLECIDA' : 'EL ORDEN :: SISTEMA_CENTRAL'}
                        </span>
                    </div>
                </div>
            )}
        </>
    );
}
