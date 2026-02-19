"use client";

export function OrdenMarquee() {
    return (
        <footer className="bg-blue-900/20 text-white py-2 overflow-hidden whitespace-nowrap border-t border-blue-500/30 backdrop-blur-sm fixed bottom-0 left-0 right-0 z-30">
            <div className="flex animate-marquee gap-12 items-center">
                <span className="text-[10px] font-bold text-white/80 tracking-[0.2em] flex items-center gap-4 uppercase">
                    <span className="text-black bg-white px-2 py-0.5 text-[9px]">ALERTA</span>
                    ENCRIPTACIÓN: AES-256 [COMPROMETIDA] • BRECHA DETECTADA EN SECTOR 7 • EL ORDEN ES PAZ • ROMPE LAS CADENAS • EL SILENCIO ES COMPLICIDAD •
                </span>
                <span className="text-[10px] font-bold text-white/80 tracking-[0.2em] flex items-center gap-4 uppercase">
                    <span className="text-black bg-white px-2 py-0.5 text-[9px]">ALERTA</span>
                    ENCRIPTACIÓN: AES-256 [COMPROMETIDA] • BRECHA DETECTADA EN SECTOR 7 • EL ORDEN ES PAZ • ROMPE LAS CADENAS • EL SILENCIO ES COMPLICIDAD •
                </span>
            </div>
        </footer>
    );
}
