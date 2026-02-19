"use client";

import { useState } from "react";

const tracks = [
    {
        id: 1,
        title: "POR PURO INTERÉS",
        duration: "03:42",
        style: "glitch",
        desc: "Distorsión pura. La caída del ídolo.",
    },
    {
        id: 2,
        title: "INSOMNIO",
        duration: "04:15",
        style: "romantic",
        desc: "No puedes dormir en un mundo que no te deja soñar.",
    },
    {
        id: 3,
        title: "SALVAJE",
        duration: "02:55",
        style: "industrial",
        desc: "Ser salvaje no es ser violento... es negarse a ser domesticado.",
    }
];

export function Discography() {
    const [activeTrack, setActiveTrack] = useState<number | null>(null);

    return (
        <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-black mb-12 text-sherwood-text border-l-8 border-accent-red pl-6">
                    ARCHIVOS SONOROS
                </h2>

                <div className="space-y-4">
                    {tracks.map((track) => (
                        <div
                            key={track.id}
                            onMouseEnter={() => setActiveTrack(track.id)}
                            onMouseLeave={() => setActiveTrack(null)}
                            className="group relative border border-white/20 hover:border-accent-red bg-black/40 p-6 cursor-pointer transition-all duration-300 hover:translate-x-2 overflow-hidden"
                        >
                            {/* Hover Background Effect */}
                            <div className={`absolute inset-0 bg-accent-red/10 transform origin-left transition-transform duration-300 ${activeTrack === track.id ? 'scale-x-100' : 'scale-x-0'}`} />

                            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-black uppercase text-white group-hover:text-accent-red transition-colors">
                                        {track.id < 10 ? `0${track.id}` : track.id}. {track.title}
                                    </h3>
                                    <p className={`font-mono text-sm text-gray-400 mt-1 transition-all duration-300 ${activeTrack === track.id ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0 md:opacity-100 md:max-h-20'}`}>
                                        {track.desc}
                                    </p>
                                </div>
                                <div className="font-mono text-accent-green">
                                    {track.duration}
                                </div>
                            </div>

                            {/* Parental Advisory or Tag */}
                            {track.style === 'glitch' && (
                                <div className="absolute right-2 top-2 opacity-20 group-hover:opacity-100 border border-white px-1 text-[10px] font-black tracking-widest uppercase">
                                    Explicit
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
