"use client";

import { ThemeProvider, useTheme } from "../context/ThemeContext";
import { SoundProvider } from "../context/SoundContext";
import { HackSequence } from "../components/HackSequence";
import { GlitchEasterEgg } from "../components/GlitchEasterEgg";
import { SurveillanceOverlay } from "../components/SurveillanceOverlay";
import { PropagandaLoader } from "../components/PropagandaLoader";
import { SoundToggle } from "../components/SoundToggle";
import { GlitchedCursor } from "../components/GlitchedCursor";
import { SherwoodReveal } from "../components/SherwoodReveal";
import { SocialCreditWidget } from "../components/SocialCreditWidget";

function HackOverlay() {
    const { isHacking, onHackComplete, isRevealing, onRevealComplete } = useTheme();
    return (
        <>
            <HackSequence isActive={isHacking} onComplete={onHackComplete} />
            <SherwoodReveal isActive={isRevealing} onComplete={onRevealComplete} />
        </>
    );
}

function GlobalEffects({ children }: { children: React.ReactNode }) {
    const { theme } = useTheme();
    return (
        <div className={theme === "signal" ? "signal-crt" : ""}>
            {children}
            <GlitchedCursor />
            <SocialCreditWidget />
        </div>
    );
}

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <SoundProvider>
            <ThemeProvider>
                <GlobalEffects>
                    <PropagandaLoader />
                    {children}
                    <HackOverlay />
                    <GlitchEasterEgg />
                    <SurveillanceOverlay />
                    <SoundToggle />
                </GlobalEffects>
            </ThemeProvider>
        </SoundProvider>
    );
}
