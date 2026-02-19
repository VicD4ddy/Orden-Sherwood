"use client";

import { createContext, useContext, useState, useCallback, useEffect, useRef } from "react";

interface SoundContextType {
    isMuted: boolean;
    toggleMute: () => void;
    playBeep: () => void;
    playDenied: () => void;
    playSuccess: () => void;
    playKeystroke: () => void;
}

const SoundContext = createContext<SoundContextType>({
    isMuted: true,
    toggleMute: () => { },
    playBeep: () => { },
    playDenied: () => { },
    playSuccess: () => { },
    playKeystroke: () => { },
});

export const useSound = () => useContext(SoundContext);

export function SoundProvider({ children }: { children: React.ReactNode }) {
    const [isMuted, setIsMuted] = useState(true); // Start muted, user opts in
    const ctxRef = useRef<AudioContext | null>(null);

    // Lazy-init AudioContext on first user interaction
    const getCtx = useCallback(() => {
        if (!ctxRef.current && typeof window !== "undefined") {
            ctxRef.current = new AudioContext();
        }
        return ctxRef.current;
    }, []);

    // Resume context if suspended (browser policy)
    const ensureResumed = useCallback(async () => {
        const ctx = getCtx();
        if (ctx && ctx.state === "suspended") {
            await ctx.resume();
        }
        return ctx;
    }, [getCtx]);

    const toggleMute = useCallback(() => {
        // First unmute initializes AudioContext
        if (isMuted) {
            ensureResumed();
        }
        setIsMuted((m) => !m);
    }, [isMuted, ensureResumed]);

    // === SOUND GENERATORS ===

    // Short hi-pitch beep (terminal command accepted)
    const playBeep = useCallback(async () => {
        if (isMuted) return;
        const ctx = await ensureResumed();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(880, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.12);
        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.15);
    }, [isMuted, ensureResumed]);



    // Access denied — low harsh buzz
    const playDenied = useCallback(async () => {
        if (isMuted) return;
        const ctx = await ensureResumed();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        gain.gain.setValueAtTime(0.4, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
    }, [isMuted, ensureResumed]);

    // Success — ascending two-tone
    const playSuccess = useCallback(async () => {
        if (isMuted) return;
        const ctx = await ensureResumed();
        if (!ctx) return;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(523, ctx.currentTime);
        osc.frequency.setValueAtTime(659, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.35, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
        osc.connect(gain).connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
    }, [isMuted, ensureResumed]);

    // Keystroke click — short noise burst
    const playKeystroke = useCallback(async () => {
        if (isMuted) return;
        const ctx = await ensureResumed();
        if (!ctx) return;
        const bufferSize = ctx.sampleRate * 0.03;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
        }
        const source = ctx.createBufferSource();
        const gain = ctx.createGain();
        source.buffer = buffer;
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        source.connect(gain).connect(ctx.destination);
        source.start();
    }, [isMuted, ensureResumed]);

    // === BACKGROUND LOOP: SIGNAL STATIC ===
    useEffect(() => {
        let source: AudioBufferSourceNode | null = null;
        let gainNode: GainNode | null = null;

        const startStatic = async () => {
            if (isMuted) return;
            const ctx = await ensureResumed();
            if (!ctx) return;

            const bufferSize = ctx.sampleRate * 2; // 2 seconds of noise
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);
            for (let i = 0; i < bufferSize; i++) {
                data[i] = (Math.random() * 2 - 1) * 0.015; // Very subtle noise
            }

            source = ctx.createBufferSource();
            gainNode = ctx.createGain();
            source.buffer = buffer;
            source.loop = true;

            gainNode.gain.setValueAtTime(0, ctx.currentTime);
            gainNode.gain.linearRampToValueAtTime(0.4, ctx.currentTime + 1.5); // Fade in

            source.connect(gainNode).connect(ctx.destination);
            source.start();
        };

        const stopStatic = () => {
            if (gainNode && ctxRef.current) {
                gainNode.gain.linearRampToValueAtTime(0, ctxRef.current.currentTime + 0.5); // Fade out
                setTimeout(() => {
                    source?.stop();
                    source?.disconnect();
                }, 600);
            }
        };

        // This is a bit tricky since SoundContext doesn't know about Theme
        // We'll need to listen to a custom event or check the DOM but better to pass it via a ref/effect from somewhere else
        // For now, let's observe the document class as a workaround 
        const observer = new MutationObserver(() => {
            const isSignal = document.documentElement.classList.contains('signal-theme');
            if (isSignal && !isMuted) {
                if (!source) startStatic();
            } else {
                stopStatic();
                source = null;
            }
        });

        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

        return () => {
            observer.disconnect();
            stopStatic();
        };
    }, [isMuted, ensureResumed]);

    return (
        <SoundContext.Provider
            value={{
                isMuted,
                toggleMute,
                playBeep,
                playDenied,
                playSuccess,
                playKeystroke,
            }}
        >
            {children}
        </SoundContext.Provider>
    );
}
