"use client";

import { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { useRouter } from "next/navigation";
import { CRTOverlay } from "@/components/common/CRTOverlay";
import { Hero } from "@/components/Hero";
import { Navbar } from "@/components/Navbar";
import { PropagandaBanner } from "@/components/PropagandaBanner";
import { LiveStats } from "@/components/LiveStats";
import { OminousCountdown } from "@/components/OminousCountdown";

export default function Home() {
  const { theme, setTheme, triggerHack } = useTheme();
  const router = useRouter();
  const [isGlitching, setIsGlitching] = useState(false);

  // If in 'signal' mode, show the full Señal Interceptada page
  if (theme === "signal") {
    return (
      <div className="relative flex min-h-screen w-full flex-col bg-[#0d1117] text-white font-inter">
        <CRTOverlay />
        <div className="grain-layer"></div>

        {/* Navbar */}
        <Navbar />

        <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 md:px-10 py-10">

          {/* === HERO — TRANSMISIÓN EN VIVO === */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Sidebar — Métricas de Control */}
            <aside className="lg:col-span-3 order-2 lg:order-1 space-y-4">
              <div className="border border-red-500/20 bg-red-500/5 rounded-lg p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-mono text-xs font-bold tracking-[0.15em] uppercase text-white/80">Métricas de Control</h3>
                  <div className="w-4 h-4 border border-white/20 rounded-sm flex items-center justify-center">
                    <div className="w-2 h-2 bg-red-500/40 rounded-sm"></div>
                  </div>
                </div>
                {/* Nivel de Armonía */}
                <div className="mb-4">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-mono text-[10px] text-white/40 uppercase">Nivel de Armonía</span>
                    <span className="font-mono text-lg font-black text-red-500">98.4%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#1978e5] to-red-500 rounded-full" style={{ width: "98.4%" }}></div>
                  </div>
                  <p className="font-mono text-[8px] text-[#1978e5]/50 mt-1">+1.2% ESTABILIDAD INCREMENTAL</p>
                </div>
                {/* Estado de la Red */}
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-mono text-[10px] text-white/40 uppercase">Estado de la Red</span>
                    <span className="font-mono text-xs font-bold text-green-400">ESTABLE</span>
                  </div>
                  <div className="flex gap-0.5 h-6">
                    {[7, 5, 8, 6, 7, 8, 3, 6].map((h, i) => (
                      <div key={i} className="flex-1 bg-[#1978e5]/40 rounded-sm self-end" style={{ height: `${h * 12}%` }}></div>
                    ))}
                  </div>
                </div>
                {/* Directivas */}
                <div>
                  <span className="font-mono text-[9px] text-white/30 uppercase tracking-wider block mb-2">Directivas de Conducta</span>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 bg-white/5 rounded px-3 py-2">
                      <span className="text-yellow-500 text-xs">⚠</span>
                      <span className="font-mono text-[10px] text-white/60">Revisión de Lealtad Pendiente</span>
                    </div>
                    <div className="flex items-center gap-2 bg-white/5 rounded px-3 py-2">
                      <span className="text-[#1978e5] text-xs">♦</span>
                      <span className="font-mono text-[10px] text-white/60">Protocolos de Silencio Activos</span>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main content — Transmisión */}
            <div className="lg:col-span-9 order-1 lg:order-2 space-y-6">
              <div className="flex items-center gap-2 font-mono text-[10px] text-white/30 uppercase tracking-wider">
                <span className="text-white/50">SISTEMA_CENTRAL</span>
                <span>/</span>
                <span className="text-red-500/70">RECURSOS</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight uppercase leading-none">
                ARCHIVOS <span className="text-red-500 italic">RECLAMADOS</span>
              </h2>

              {/* Live Transmission */}
              <div className="relative group rounded-lg overflow-hidden border border-red-500/20">
                <div className="absolute top-3 left-3 z-10 flex items-center gap-2 bg-red-600/90 px-3 py-1 rounded text-[10px] font-mono font-bold tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                  TRANSMISIÓN EN VIVO
                </div>
                <div
                  className="w-full aspect-video bg-cover bg-center relative"
                  style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfiQlx3oxdJU1qgg0duWKzILewVsgqacNBOR6tJFlbsqIsF5aB0LuAX0cEpS5k213oz4dm9tLJ0w4EbnvW1-eFTSYwcNZ5iodbCjyIEcjDl9NRcGFkDYj0YdDR-L85JXVZBC4dy-O1A9TUzM1M2PnUeO08qbTXBl9lHeJnYA4QDPBX8ELcpO5tVKgjenvY_6Y6k8iXKM2VmAlm4Giq1ZCPskioquiDNfPGlwt3hBiwVlRUQb1KmFb0-ubTuiGj1m7TwPHvW8ViKMI")` }}
                >
                  <div className="absolute inset-0 noise-overlay opacity-20"></div>
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
                  <div className="absolute bottom-0 left-0 p-6">
                    <p className="text-red-500 font-mono text-xs tracking-widest mb-1">SEÑAL INTERCEPTADA</p>
                    <h3 className="text-white text-2xl md:text-3xl font-black leading-tight">&quot;LA VERDAD NO SE PUEDE SILENCIAR&quot;</h3>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* === ARCHIVOS RECLAMADOS — Resource Cards === */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
            {/* El Manifiesto */}
            <div className="border border-red-500/15 bg-red-500/5 rounded-lg p-5 group hover:border-red-500/40 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" /></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-wide">El Manifiesto</h4>
                    <p className="font-mono text-[9px] text-white/30">REF: LIBERTAD-01</p>
                  </div>
                </div>
                <svg className="w-4 h-4 text-white/15" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" /></svg>
              </div>
              <p className="text-xs text-white/50 leading-relaxed mb-4">
                Nuestras voces son el ruido que no pueden filtrar. No somos números, somos la interferencia.
              </p>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] bg-red-600 text-white px-2.5 py-1 rounded font-bold tracking-wider cursor-pointer hover:bg-red-500 transition-colors" onClick={() => router.push('/sherwood')}>DIFUNDIR</span>
                <span className="font-mono text-[10px] text-red-500/70 font-bold tracking-wider cursor-pointer hover:text-red-400 transition-colors">LEER</span>
              </div>
            </div>

            {/* Pistas Filtradas */}
            <div className="border border-red-500/15 bg-red-500/5 rounded-lg p-5 group hover:border-red-500/40 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z" clipRule="evenodd" /></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-wide">Pistas Filtradas</h4>
                    <p className="font-mono text-[9px] text-white/30">REF: AUDIO-X-042</p>
                  </div>
                </div>
                <span className="font-mono text-[9px] text-yellow-500/60">♪♪</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed mb-4">
                Grabaciones prohibidas recuperadas de los servidores del Sector 4. Escucha el eco de la verdad.
              </p>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] border border-red-500 text-red-500 px-2.5 py-1 rounded font-bold tracking-wider cursor-pointer hover:bg-red-500 hover:text-white transition-colors">DESCARGA CRÍTICA</span>
                <span className="font-mono text-[10px] text-red-500/70 font-bold tracking-wider cursor-pointer hover:text-red-400 transition-colors">REPRODUCIR</span>
              </div>
            </div>

            {/* Mapa de Ruta */}
            <div className="border border-red-500/15 bg-red-500/5 rounded-lg p-5 group hover:border-red-500/40 transition-colors">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-black uppercase tracking-wide">Mapa de Ruta</h4>
                    <p className="font-mono text-[9px] text-white/30">REF: SHRD-MAP</p>
                  </div>
                </div>
                <span className="text-red-500 text-lg leading-none">↓</span>
              </div>
              <p className="text-xs text-white/50 leading-relaxed mb-4">
                Puntos de encuentro y zonas seguras fuera de la red de vigilancia. Sigue las marcas rojas.
              </p>
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] border border-white/20 text-white/60 px-2.5 py-1 rounded font-bold tracking-wider cursor-pointer hover:border-white/40 hover:text-white transition-colors">URGENTE</span>
                <span className="font-mono text-[10px] text-red-500/70 font-bold tracking-wider cursor-pointer hover:text-red-400 transition-colors">ACCEDER</span>
              </div>
            </div>
          </section>

          {/* === BANNER CTA + CANAL CERO === */}
          <section className="grid grid-cols-1 md:grid-cols-12 gap-5 mt-12">
            {/* Banner — Despierta */}
            <div className="md:col-span-4 bg-gradient-to-br from-red-700 to-red-900 rounded-lg p-8 flex flex-col items-center justify-center text-center relative overflow-hidden group cursor-pointer" onClick={() => router.push('/sherwood')}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-white/80 mb-2">Rompe las cadenas</p>
              <h3 className="text-4xl md:text-5xl font-black italic uppercase tracking-tight">DESPIERTA</h3>
              <span className="text-4xl mt-3 animate-pulse">⚡</span>
            </div>

            {/* Canal Cero */}
            <div className="md:col-span-8 border border-white/10 bg-white/[0.02] rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="font-mono text-[10px] bg-white/10 text-white/50 px-2 py-0.5 rounded tracking-wider font-bold">HACKED</span>
                <div>
                  <h4 className="text-lg font-black uppercase tracking-wide">Canal Cero</h4>
                  <p className="font-mono text-[9px] text-red-500/60">REF: CONEXIÓN_ESTABLECIDA</p>
                </div>
              </div>
              <p className="text-sm text-white/50 leading-relaxed mb-4">
                Acceso total concedido. Bienvenido a la red Sherwood.
              </p>
              <div className="flex items-center justify-between">
                <svg className="w-5 h-5 text-white/20" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                <span className="font-mono text-xs text-green-400 font-bold tracking-widest cursor-pointer hover:text-green-300 transition-colors" onClick={() => router.push('/sherwood')}>ONLINE</span>
              </div>
            </div>
          </section>

        </main>

        {/* Footer */}
        <footer className="mt-20 border-t border-red-500/10 bg-black/40 py-6 px-6">
          <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              <span className="font-mono text-[10px] text-red-500/50 tracking-widest uppercase">SISTEMA COMPROMETIDO</span>
              <span className="font-mono text-[10px] text-white/20">● ERROR_HASH: 0xDEAD_BEEF</span>
            </div>
            <div className="flex items-center gap-6">
              <span className="font-mono text-[10px] text-white/20 tracking-wider">USER: SHERWOOD_ADMIN</span>
              <span className="font-mono text-[10px] text-red-500 font-bold tracking-wider animate-pulse">LA RESISTENCIA ES REAL</span>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  const handleHack = () => {
    triggerHack();
  };

  // Default: Full "El Orden" page (scroll-down layout matching reference)
  return (
    <div className={`relative flex min-h-screen w-full flex-col bg-[#111922] text-white font-inter ${isGlitching ? 'animate-[screen-shake_0.1s_infinite]' : ''}`}>
      {/* Overlays */}
      <CRTOverlay />
      <div className="grain-layer"></div>
      <div className="fixed top-0 w-full h-[120px] bg-gradient-to-b from-transparent via-cyan-500/10 to-transparent animate-scanline pointer-events-none z-[51]"></div>

      {/* ===== HEADER / NAVBAR ===== */}
      <Navbar />

      {/* ===== MAIN CONTENT ===== */}
      <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 md:px-10 py-10">


        {/* === HERO SECTION === */}
        <section id="hero" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* TV Image Panel */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-[#1978e5] to-red-500 opacity-20 group-hover:opacity-40 blur transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-[#111922] border border-white/10 p-1 rounded-lg overflow-hidden shadow-2xl">
                <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none mix-blend-overlay"></div>
                <div
                  className="w-full aspect-video bg-cover bg-center transition-transform duration-[5s] hover:scale-105 relative flex items-center justify-center"
                  style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAfiQlx3oxdJU1qgg0duWKzILewVsgqacNBOR6tJFlbsqIsF5aB0LuAX0cEpS5k213oz4dm9tLJ0w4EbnvW1-eFTSYwcNZ5iodbCjyIEcjDl9NRcGFkDYj0YdDR-L85JXVZBC4dy-O1A9TUzM1M2PnUeO08qbTXBl9lHeJnYA4QDPBX8ELcpO5tVKgjenvY_6Y6k8iXKM2VmAlm4Giq1ZCPskioquiDNfPGlwt3hBiwVlRUQb1KmFb0-ubTuiGj1m7TwPHvW8ViKMI")` }}
                >
                  <div className="absolute inset-0 noise-overlay animate-[screen-shake_0.1s_infinite]"></div>
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
                  {/* Signal battle text overlay */}
                  <div className="relative z-20 font-mono font-black text-xl md:text-3xl text-center px-4 animate-[signal-battle_4s_infinite_step-end]">
                    EL SILENCIO ES COMPLICIDAD
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Text & CTA */}
          <div className="lg:col-span-5 flex flex-col gap-6 lg:justify-center">
            <div className="flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-red-500 font-mono text-xs mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                BRECHA_DETECTADA // ACCESO_NO_AUTORIZADO
              </div>
              <h1 className="text-white text-5xl md:text-7xl font-black leading-[0.9] tracking-tighter uppercase mb-4">
                <span className="block animate-[intense-glitch_2.5s_infinite_linear_alternate-reverse]">EL ORDEN</span>
                <span className="block text-[#1978e5] animate-[intense-glitch_2.5s_infinite_linear_alternate-reverse]">ES PAZ</span>
              </h1>
              <p className="text-white/60 text-base md:text-lg font-normal leading-relaxed max-w-md italic border-l-4 border-[#1978e5] pl-4">
                El Orden es Paz. Tu cumplimiento asegura nuestra estabilidad colectiva.{" "}
                <span className="text-red-500/80 line-through decoration-2">Mantén la armonía dentro del estado.</span>
                <span className="text-red-500 font-mono font-bold block mt-2">ROMPE LAS CADENAS.</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={handleHack}
                className="flex-1 md:flex-none min-w-[160px] cursor-pointer items-center justify-center rounded h-14 px-8 bg-[#1978e5] text-white text-lg font-black tracking-widest hover:bg-white hover:text-black transition-all active:translate-y-1"
              >
                HACKEAR
              </button>
              <button
                onClick={handleHack}
                className="flex-1 md:flex-none min-w-[160px] cursor-pointer items-center justify-center rounded h-14 px-8 border-2 border-red-500 text-red-500 text-lg font-black tracking-widest hover:bg-red-500 hover:text-white transition-all animate-[button-glitch_1.5s_infinite_step-end] bg-red-500/10"
              >
                RESISTIR
              </button>
            </div>
          </div>
        </section>

        {/* === PROPAGANDA TICKER === */}
        <div className="-mx-4 md:-mx-10 mt-12">
          <PropagandaBanner />
        </div>

        {/* === BOLETINES DEL ESTADO === */}
        <section id="boletines" className="mt-20">
          <div className="flex items-center justify-between px-4 pb-6">
            <h2 className="text-white text-2xl font-black leading-tight tracking-[0.3em] uppercase flex items-center gap-3">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-[#1978e5]">
                <path d="M18.375 2.25c-1.035 0-1.875.84-1.875 1.875v15.75c0 1.035.84 1.875 1.875 1.875h.75c1.035 0 1.875-.84 1.875-1.875V4.125c0-1.036-.84-1.875-1.875-1.875h-.75zM9.75 8.625c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v11.25c0 1.035-.84 1.875-1.875 1.875h-.75a1.875 1.875 0 01-1.875-1.875V8.625zM3 13.125c0-1.036.84-1.875 1.875-1.875h.75c1.036 0 1.875.84 1.875 1.875v6.75c0 1.035-.84 1.875-1.875 1.875h-.75A1.875 1.875 0 013 19.875v-6.75z" />
              </svg>
              BOLETINES DEL ESTADO
            </h2>
            <span className="font-mono text-xs text-[#1978e5]/50 hidden md:block">ENCRIPTACIÓN: AES-256 [COMPROMETIDA]</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4">
            {/* Card 1 */}
            <div className="group relative overflow-hidden rounded-lg aspect-video bg-[#111922] border border-[#1978e5]/20 hover:border-red-500 transition-colors cursor-pointer" onClick={() => router.push('/terminal')}>
              <div
                className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity"
                style={{ backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.9) 0%, transparent 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuAm7PU6goi8fAcB2-7vEggT8MAFylLZNB3ckES6DQnFncVoO9LvoeEHYuBK37yufNa1Yqi93oRxRTZxaD_r7fQecp4SXbUIb6Gmr2VBfmitCX28wyjXodkegiVjdqvcHOdmAyRfrM_s2T8QpyKtM19r1W1D1J9tyPNR1SB_ZFuMs7XQWvJ5UWwX6FgVMyK3liqIaj-RwkCJqtHRGrSJUH3n8slW3H_xO3WeachFU3LzYN0-rAv0Oo_WHZJh40TPoGqWAyGFH5ap7V8")` }}
              ></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <p className="text-[#1978e5] font-mono text-[10px] mb-1">TERMINAL DE MANDO // ACCESO NIVEL 5</p>
                <p className="text-white text-xl font-black leading-tight group-hover:translate-x-2 transition-transform">Terminal de Mando</p>
                <div className="h-1 w-0 group-hover:w-full bg-red-500 mt-2 transition-all duration-500"></div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group relative overflow-hidden rounded-lg aspect-video bg-[#111922] border border-[#1978e5]/20 hover:border-red-500 transition-colors cursor-pointer" onClick={() => router.push('/recursos')}>
              <div
                className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity"
                style={{ backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.9) 0%, transparent 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuDXgrZFHHZTx8Bxojo2gFpvnceHRbKkjY9AVHqzqcGhLu5ACWeUnHri2_CiYMYBONNuTo6GW6fI1I9Iih9ZUKSP8UsORkIjfi8926Zz1GGcewn5kiY2iGfAD_QWkxrbZZSF_k8CRCF-KXHaedIjExD2o1IGt-EnyRTaCyLNyXZ-a9TgvvO_ze-vI0xh9VRWUxnG1-pNKyE5F8Vh53CiZYjoCh6srNcBO1dIUqp_lmGBeEktsQdW0GccVG8425SUEs90zJt0lHjNulQ")` }}
              ></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <p className="text-[#1978e5] font-mono text-[10px] mb-1">PORTAL DE RECURSOS // DIRECTIVAS</p>
                <p className="text-white text-xl font-black leading-tight group-hover:translate-x-2 transition-transform">Portal de Recursos</p>
                <div className="h-1 w-0 group-hover:w-full bg-red-500 mt-2 transition-all duration-500"></div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="group relative overflow-hidden rounded-lg aspect-video bg-[#111922] border border-[#1978e5]/20 hover:border-red-500 transition-colors cursor-pointer sm:col-span-2 lg:col-span-1" onClick={() => router.push('/armonia')}>
              <div
                className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity"
                style={{ backgroundImage: `linear-gradient(0deg, rgba(0,0,0,0.9) 0%, transparent 100%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuBGSakGvWQWolkPEvhujAvUwqF5ZMy6M8r2yU9Ri9et6J7VSpWbexEn6oQV4_Ny-o4c0K8mAvKugWGRGMCyuIl-zpPtAXvyX6nqspuJxrfu-Iw2DyZCmdn3dDRGq_iWArToJie4maL3tm1RNvdEALzek6yFZrV_Xv9Tl3xMn2jrfKqZ70VVlGELg1lCxVWP3UVNFNMkq8PaSPEbhWRZJXmaYTOfCennFUSq9Xgp6s9D1bITOD_fK_YL8YLRQc2PnWdv0M0NTA-HBHY")` }}
              ></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                <p className="text-red-500 font-mono text-[10px] mb-1">ALERTA: DISONANCIA DETECTADA</p>
                <p className="text-white text-xl font-black leading-tight group-hover:translate-x-2 transition-transform">Monitor de Armonía</p>
                <div className="h-1 w-0 group-hover:w-full bg-red-500 mt-2 transition-all duration-500"></div>
              </div>
            </div>
          </div>
        </section>

        {/* === PROPAGANDA TICKER 2 === */}
        <div className="-mx-4 md:-mx-10 mt-12">
          <PropagandaBanner />
        </div>

        {/* === LIVE STATS COUNTERS === */}
        <LiveStats />

        {/* === METRICS === */}
        <section id="metricas" className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 px-4">
          <div className="flex flex-col gap-2 rounded-lg p-8 border border-[#1978e5]/20 bg-[#1978e5]/5 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 00-1.032 0 11.209 11.209 0 01-7.877 3.08.75.75 0 00-.722.515A12.74 12.74 0 002.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 00.374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 00-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08zm3.094 8.016a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-[#1978e5] text-xs font-black uppercase tracking-[0.2em]">Tasa de Cumplimiento</p>
            <p className="text-white tracking-tighter text-4xl font-black leading-tight">99.9%</p>
            <div className="flex items-center gap-2">
              <span className="text-green-400 text-xs font-mono">+0.2%</span>
              <div className="h-px flex-1 bg-white/10"></div>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-lg p-8 border border-red-500/30 bg-red-500/5 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity text-red-500">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clipRule="evenodd" />
              </svg>
            </div>
            <p className="text-red-500 text-xs font-black uppercase tracking-[0.2em]">Índice de Armonía</p>
            <p className="text-white tracking-tighter text-4xl font-black leading-tight">ÓPTIMO</p>
            <div className="flex items-center gap-2">
              <span className="text-red-500 text-xs font-mono">ESTABLE</span>
              <div className="h-px flex-1 bg-white/10"></div>
            </div>
          </div>

          <div className="flex flex-col gap-2 rounded-lg p-8 border border-[#1978e5]/20 bg-[#1978e5]/5 backdrop-blur-md relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-100 transition-opacity">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                <path d="M11.47 3.841a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.061l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.689z" />
                <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.432z" />
              </svg>
            </div>
            <p className="text-[#1978e5] text-xs font-black uppercase tracking-[0.2em]">Eventos de Desviación</p>
            <p className="text-white tracking-tighter text-4xl font-black leading-tight">0.01%</p>
            <div className="flex items-center gap-2">
              <span className="text-red-500 text-xs font-mono animate-pulse">FALLO</span>
              <div className="h-px flex-1 bg-white/10"></div>
            </div>
          </div>
        </section>

        {/* === OMINOUS COUNTDOWN === */}
        <OminousCountdown />

      </main>

      {/* ===== FOOTER ===== */}
      <footer className="mt-20 border-t border-white/5 bg-black/40 py-10 px-6">
        <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4 grayscale opacity-50">
            <div className="w-6 h-6 bg-[#1978e5] rounded-sm"></div>
            <span className="font-mono text-[10px] tracking-widest uppercase">EL ORDEN // MINISTERIO DE LA VERDAD // 1954-2024</span>
          </div>
          <div className="flex gap-8">
            <a className="text-[10px] font-mono hover:text-red-500 transition-colors tracking-widest uppercase cursor-pointer">Política de Privacidad</a>
            <a className="text-[10px] font-mono hover:text-red-500 transition-colors tracking-widest uppercase cursor-pointer">Derechos del Ciudadano</a>
            <a className="text-[10px] font-mono hover:text-red-500 transition-colors tracking-widest uppercase cursor-pointer" onClick={() => router.push('/reglas')}>Reportar Desviación</a>
          </div>
        </div>
        <div className="text-center mt-10">
          <p className="text-[8px] font-mono text-white/20 uppercase tracking-[0.5em]">Estado del sistema: Crítico | Usuario: No autorizado | Terminal: 0x8F2A</p>
        </div>
      </footer>
    </div>
  );
}
