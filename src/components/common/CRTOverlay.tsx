export function CRTOverlay() {
    return (
        <>
            <div className="crt-overlay z-50 fixed inset-0 pointer-events-none" />
            <div className="grain-layer z-[60] fixed -top-1/2 -left-1/2 w-[200%] h-[200%] pointer-events-none opacity-[0.08]" />
            <div className="fixed top-0 w-full h-[120px] bg-gradient-to-b from-transparent via-[rgba(0,255,255,0.1)] to-transparent animate-[scanline_6s_linear_infinite] pointer-events-none z-[51] opacity-50" />
        </>
    );
}
