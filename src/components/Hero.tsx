"use client";

import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { useRouter } from "next/navigation";

export function Hero() {
    const { theme, setTheme } = useTheme();
    const [isGlitching, setIsGlitching] = useState(false);
    const router = useRouter();

    const handleInteraction = () => {
        if (theme === "orden") {
            // Stage 1: Glitch and switch to Signal
            setIsGlitching(true);
            setTimeout(() => {
                setTheme("signal");
            }, 1500);
            setTimeout(() => {
                setIsGlitching(false);
            }, 2500);
        } else if (theme === "signal") {
            // Stage 2: Navigate to Sherwood
            router.push("/sherwood");
        }
    };

    const isSignalOrSherwood = theme === "signal" || theme === "sherwood";

    return (
        <section className={`relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden ${isGlitching ? 'animate-[intense-glitch_0.2s_infinite]' : 'transition-colors duration-1000'}`}>

            {/* Background Layer */}
            <div className={`absolute inset-0 transition-opacity duration-1000 ${isSignalOrSherwood ? 'opacity-0' : 'opacity-100'}`}>
                <div className="absolute inset-0 bg-[#F5F5F0]" />
            </div>

            <div className={`absolute inset-0 transition-opacity duration-1000 ${isSignalOrSherwood ? 'opacity-100' : 'opacity-0'}`}>
                {/* Sherwood/Signal Background */}
                <div className="absolute inset-0 bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhVSBQrB9TrsGA_ZUZBLill3FjXpeFSaP96WBUZEJ2v7GpfHX6WZZweXB92vy5OJAcfbIX_L4ZsozIOhUkpDssiE3vD2DiZdaba9DhP2SaoklX1fDZ26--y0q76pn78RvXDqiLgv9l4WfPIdyAtofNhpusru3Wt92AIPPpJy2LeH2LnCz6A5Kvx9Mo33m5L1MvdfLuMeqBjAM7XSewQ8f9kVWNQgrVxI9gPHmHTwIDn9hnagIdvGH0BZ6NGVId2XVvdYKxzvkR32g')] bg-cover bg-center grayscale mix-blend-multiply opacity-40" />
            </div>


            {/* Content Layer */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                {/* Visual/Mask Column */}
                <div className="lg:col-span-7 flex flex-col gap-8 order-2 lg:order-1">
                    <div className="relative group">
                        <div className={`absolute -inset-1 bg-gradient-to-r from-blue-600 to-red-600 opacity-20 blur transition duration-1000 ${isSignalOrSherwood ? 'opacity-0' : 'group-hover:opacity-40'}`}></div>
                        <div className="relative aspect-video bg-black/50 border border-white/10 rounded-lg overflow-hidden shadow-2xl">
                            {/* Dynamic Image based on Theme */}
                            <div
                                className={`w-full h-full bg-cover bg-center transition-all duration-700 ${isSignalOrSherwood ? 'scale-105 saturate-0' : 'scale-100 saturate-100'}`}
                                style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAfiQlx3oxdJU1qgg0duWKzILewVsgqacNBOR6tJFlbsqIsF5aB0LuAX0cEpS5k213oz4dm9tLJ0w4EbnvW1-eFTSYwcNZ5iodbCjyIEcjDl9NRcGFkDYj0YdDR-L85JXVZBC4dy-O1A9TUzM1M2PnUeO08qbTXBl9lHeJnYA4QDPBX8ELcpO5tVKgjenvY_6Y6k8iXKM2VmAlm4Giq1ZCPskioquiDNfPGlwt3hBiwVlRUQb1KmFb0-ubTuiGj1m7TwPHvW8ViKMI')` }}
                            >
                                <div className="absolute inset-0 bg-black/20 mix-blend-overlay"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Text/Action Column */}
                <div className="lg:col-span-5 flex flex-col gap-6 lg:justify-center order-1 lg:order-2">
                    {/* Hidden Link to Rules */}
                    <div
                        onClick={() => router.push('/reglas')}
                        className={`inline-flex items-center gap-2 font-mono text-xs mb-2 transition-colors duration-300 cursor-pointer ${isSignalOrSherwood ? 'text-accent-red' : 'text-blue-500 hover:text-blue-400'}`}
                        title={!isSignalOrSherwood ? "Ver Protocolos" : ""}
                    >
                        <span className="relative flex h-2 w-2">
                            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isSignalOrSherwood ? 'bg-accent-red' : 'bg-blue-500'}`}></span>
                            <span className={`relative inline-flex rounded-full h-2 w-2 ${isSignalOrSherwood ? 'bg-accent-red' : 'bg-blue-500'}`}></span>
                        </span>
                        {isSignalOrSherwood ? 'SEÑAL_INTERCEPTADA' : 'SISTEMA_ESTABLE: 99.9%'}
                    </div>

                    <h1 className="text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter uppercase mb-2">
                        <span className="block">{isSignalOrSherwood ? 'NO SOMOS' : 'EL ORDEN'}</span>
                        <span className={`block ${isSignalOrSherwood ? 'text-accent-red' : 'text-blue-500'}`}>{isSignalOrSherwood ? 'NÚMEROS' : 'ES PAZ'}</span>
                    </h1>

                    <p className={`text-base md:text-lg font-normal leading-relaxed max-w-md italic border-l-4 pl-4 border-current ${isSignalOrSherwood ? 'text-gray-300' : 'text-gray-600'}`}>
                        {isSignalOrSherwood
                            ? "El silencio no te protegerá. La señal ha sido interceptada. ¿Estás listo para ver la verdad?"
                            : "Tu cumplimiento asegura nuestra estabilidad colectiva. Mantén la armonía."
                        }
                    </p>

                    <div className="pt-8">
                        <button
                            onClick={handleInteraction}
                            className={`relative group flex items-center justify-center px-8 h-14 w-full md:w-auto overflow-hidden rounded font-black tracking-widest transition-all uppercase 
                  ${isSignalOrSherwood
                                    ? 'bg-transparent border-2 border-accent-red text-accent-red hover:bg-accent-red hover:text-white shadow-[0_0_15px_rgba(217,26,26,0.4)]'
                                    : 'bg-blue-600 text-white hover:bg-blue-700'
                                }`}
                        >
                            <span className={`absolute inset-0 w-full h-full bg-white/10 transform -skew-x-12 -translate-x-full transition-transform duration-500 group-hover:translate-x-full`} />
                            {isSignalOrSherwood ? 'ÚNETE A LA RESISTENCIA' : 'HACKEAR'}
                        </button>
                    </div>

                </div>

            </div>

        </section>
    );
}
