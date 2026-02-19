export function LiveGallery() {
    return (
        <section className="py-20 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between mb-12">
                    <h2 className="text-4xl md:text-6xl font-black text-sherwood-text">
                        EN VIVO
                    </h2>
                    <div className="hidden md:block w-32 h-1 bg-accent-green animate-pulse" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Image 1 */}
                    <div className="relative aspect-square group overflow-hidden bg-gray-900">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1574169208507-84376144848b')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"></div>
                        <div className="absolute inset-0 bg-accent-red/20 opacity-0 group-hover:opacity-100 pointer-events-none mix-blend-multiply transition-opacity duration-300" />
                        <div className="absolute bottom-0 left-0 p-4 bg-black/80 w-full translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                            <p className="font-mono text-accent-green text-xs">LOC: BÚNKER 04</p>
                        </div>
                    </div>

                    {/* Image 2 - Halftone effect simulation via CSS/Pattern */}
                    <div className="relative aspect-square group overflow-hidden bg-gray-900 md:col-span-2">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1493225255756-d9584f8606e9')] bg-cover bg-center grayscale contrast-125 group-hover:contrast-100 transition-all duration-500"></div>
                        {/* Raster/Grid Overlay */}
                        <div className="absolute inset-0 bg-[radial-gradient(circle,black_1px,transparent_1px)] bg-[length:4px_4px] opacity-40 group-hover:opacity-10 transition-opacity" />

                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <span className="text-6xl font-black text-white stroke-black stroke-2" style={{ WebkitTextStroke: '1px black' }}>RUIDO REAL</span>
                        </div>
                    </div>

                    {/* Image 3 */}
                    <div className="relative aspect-video md:aspect-auto md:col-span-2 group overflow-hidden bg-gray-900">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516450360452-9312f5e86fc7')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-500"></div>
                        <div className="absolute top-4 right-4 bg-accent-red text-white text-xs font-bold px-2 py-1 rotate-3 group-hover:rotate-0 transition-transform">
                            SOLD OUT
                        </div>
                    </div>

                    {/* Image 4 */}
                    <div className="relative aspect-square group overflow-hidden bg-gray-900">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1470225620780-dba8ba36b745')] bg-cover bg-center sepia group-hover:sepia-0 transition-all duration-500"></div>
                    </div>

                </div>
            </div>
        </section>
    );
}
