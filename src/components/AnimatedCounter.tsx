"use client";

import { useState, useEffect, useRef } from "react";

interface AnimatedCounterProps {
    /** The target value to count up to */
    target: number;
    /** Duration of the count animation in ms */
    duration?: number;
    /** Prefix before the number (e.g. "$") */
    prefix?: string;
    /** Suffix after the number (e.g. "%" or "K") */
    suffix?: string;
    /** Number of decimal places */
    decimals?: number;
    /** Whether to use comma separators */
    separator?: boolean;
    /** CSS class for the number */
    className?: string;
}

export function AnimatedCounter({
    target,
    duration = 2000,
    prefix = "",
    suffix = "",
    decimals = 0,
    separator = true,
    className = "",
}: AnimatedCounterProps) {
    const [current, setCurrent] = useState(0);
    const [hasAnimated, setHasAnimated] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);

    // Intersection Observer — only animate when visible
    useEffect(() => {
        const el = ref.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasAnimated) {
                    setHasAnimated(true);
                }
            },
            { threshold: 0.3 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, [hasAnimated]);

    // Animate the count
    useEffect(() => {
        if (!hasAnimated) return;

        const start = performance.now();
        const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            // Ease-out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            setCurrent(eased * target);

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setCurrent(target);
            }
        };
        requestAnimationFrame(animate);
    }, [hasAnimated, target, duration]);

    const formatNumber = (n: number) => {
        const fixed = n.toFixed(decimals);
        if (!separator) return fixed;
        const [intPart, decPart] = fixed.split(".");
        const formatted = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return decPart ? `${formatted}.${decPart}` : formatted;
    };

    return (
        <span ref={ref} className={className}>
            {prefix}{formatNumber(current)}{suffix}
        </span>
    );
}
