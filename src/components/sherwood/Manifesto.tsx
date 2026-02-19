export function Manifesto() {
    return (
        <section className="relative py-20 px-4">
            <div className="max-w-4xl mx-auto relative bg-[#f0f0f0] text-black p-8 md:p-16 transform -rotate-1 shadow-2xl">
                {/* Paper texture/tape effect */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-yellow-100/80 rotate-2 border border-black/10 shadow-sm" />

                <h2 className="text-5xl md:text-7xl font-black mb-8 uppercase tracking-tighter border-b-4 border-black pb-4">
                    NOSOTROS
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono text-sm md:text-base leading-relaxed">
                    <p>
                        <strong className="block text-xl mb-2 font-sans font-black uppercase">01. EL SILENCIO MATA</strong>
                        Vivimos en una sociedad anestesiada por la comodidad y la vigilancia. El Orden te dice que sonrías, que consumas, que obedezcas. Nosotros decimos: GRITA.
                    </p>
                    <p>
                        <strong className="block text-xl mb-2 font-sans font-black uppercase">02. LA VERDAD ES SUCIA</strong>
                        No busques perfección. Busca honestidad. Nuestra música no está pulida porque la realidad tampoco lo está. El ruido es la única frecuencia que no pueden controlar.
                    </p>
                    <p className="md:col-span-2 text-xl font-black italic border-2 border-black p-4 text-center mt-4">
                        "SOMOS LA INTERFERENCIA EN TU SEÑAL."
                    </p>
                </div>

                {/* Decorative elements */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-accent-red opacity-80 rounded-full blur-xl animate-pulse" />
            </div>
        </section>
    );
}
