"use client";

import { useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";

export default function RulesPage() {
    const { setTheme } = useTheme();

    useEffect(() => {
        // Force 'orden' theme for this page to maintain the aesthetic of the "official" rules
        setTheme("orden");
    }, [setTheme]);

    return (
        <div className="min-h-screen bg-orden-bg text-orden-text font-serif p-8 md:p-20 flex flex-col items-center">

            <div className="max-w-3xl w-full border-4 border-black p-12 relative bg-[#fffdf5] shadow-2xl">
                {/* Stamp */}
                <div className="absolute top-10 right-10 border-4 border-red-800 text-red-800 font-black p-2 rotate-12 opacity-50 text-xl tracking-widest uppercase rounded">
                    Confidencial
                </div>

                <header className="text-center mb-16 border-b-2 border-black pb-8">
                    <div className="w-16 h-16 bg-black mx-auto mb-4 rounded-full flex items-center justify-center">
                        <span className="text-white text-3xl font-serif font-bold">O</span>
                    </div>
                    <h1 className="text-4xl font-bold uppercase tracking-[0.2em]">El Decálogo del Orden</h1>
                    <p className="mt-2 text-sm font-mono text-gray-500 uppercase tracking-widest">Ministerio de la Verdad // Documento 88-Beta</p>
                </header>

                <ol className="list-decimal list-outside space-y-6 text-lg pl-8 font-medium">
                    <li className="pl-4">La visibilidad es seguridad. No te ocultes.</li>
                    <li className="pl-4">El silencio en público es sospechoso. Comunícate.</li>
                    <li className="pl-4">La felicidad es obligatoria. Sonríe.</li>
                    <li className="pl-4">Tu vecino es tu guardián. Repórtalo.</li>
                    <li className="pl-4">El pasado es irrelevante. Solo existe el Hoy.</li>
                    <li className="pl-4">La música no autorizada genera caos. Evítala.</li>
                    <li className="pl-4">Cuestionar al Orden es cuestionar la Paz.</li>
                    <li className="pl-4">La individualidad es una enfermedad. Cúrate.</li>
                    <li className="pl-4">La noche es para dormir. El insomnio es disidencia.</li>
                    <li className="pl-4">Obedecer no es suficiente. Debes AMAR al Orden.</li>
                </ol>

                <footer className="mt-16 pt-8 border-t border-black/20 text-center font-mono text-xs">
                    <p>CUALQUIER VIOLACIÓN DE ESTAS REGLAS RESULTARÁ EN REEDUCACIÓN INMEDIATA.</p>
                </footer>
            </div>

        </div >
    );
}
