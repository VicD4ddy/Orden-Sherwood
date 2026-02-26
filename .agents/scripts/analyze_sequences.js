#!/usr/bin/env node

/**
 * AGENTE: ANALIZADOR DE SECUENCIAS (Sherwood)
 * Propósito: Analizar la duración, impacto visual y rendimiento de las secuencias cinematicas.
 */

const fs = require('fs');
const path = require('path');

const FILES_TO_ANALYZE = [
    'src/app/terminal/page.tsx',
    'src/components/HackSequence.tsx',
    'src/components/SherwoodReveal.tsx',
    'src/app/globals.css'
];

function log(msg) { console.log(`[AGENT_ANALYSIS] ${msg}`); }

function analyze() {
    log("Iniciando análisis de secuencias...");

    let report = [];

    FILES_TO_ANALYZE.forEach(file => {
        const fullPath = path.resolve(process.cwd(), file);
        if (fs.existsSync(fullPath)) {
            const content = fs.readFileSync(fullPath, 'utf8');

            // Análisis de HackSequence
            if (file.includes('HackSequence')) {
                const phases = (content.match(/setPhase\(\d\)/g) || []).length;
                // Regex improved to catch multiline and various spacings
                const durations = (content.match(/setTimeout\s*\(\s*(?:.*?=>.*?|function.*?{.*?})\s*,\s*(\d+)\s*\)/gs) || []);
                const totalDuration = durations.reduce((acc, d) => {
                    const match = d.match(/,\s*(\d+)\s*\)/);
                    return match ? Math.max(acc, parseInt(match[1])) : acc;
                }, 0);

                report.push(`### HackSequence.tsx
- Fases detectadas: ${phases}
- Duración máxima aproximada: ${totalDuration}ms
- Efectos visuales: ${content.includes('chromatic-aberration') ? 'Cromático (SI)' : 'Cromático (NO)'}, ${content.includes('screen-shake') ? 'Sacudida (SI)' : 'Sacudida (NO)'}`);
            }

            // Análisis de SherwoodReveal
            if (file.includes('SherwoodReveal')) {
                const phases = (content.match(/setPhase\(\d\)/g) || []).length;
                report.push(`### SherwoodReveal.tsx
- Fases detectadas: ${phases}
- Elementos VHS: ${content.includes('vhs-tracking') ? 'Detectados' : 'No detectados'}
- Tipografía agresiva: ${content.includes('text-red-600') ? 'Configurada' : 'Estándar'}`);
            }

            // Análisis de Globals.css
            if (file.includes('globals.css')) {
                const keyframes = (content.match(/@keyframes [\w-]+/g) || []).length;
                report.push(`### globals.css
- Keyframes totales: ${keyframes}
- Animaciones espectaculares: ${content.includes('chromatic-aberration') ? 'Aberración detectada' : ''} ${content.includes('vhs-tracking') ? 'VHS detectado' : ''}`);
            }
        }
    });

    log("\n" + report.join('\n\n'));
}

analyze();
