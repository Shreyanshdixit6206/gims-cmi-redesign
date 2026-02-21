"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

interface StatCardProps {
    numberStr: string;
    label: string;
}

export function StatCard({ numberStr, label }: StatCardProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });
    const [count, setCount] = useState(numberStr);

    useEffect(() => {
        if (!isInView) return;

        // A simple animation logic to parse out numbers and animate them
        const match = numberStr.match(/([\d.]+)(.*)/);
        if (!match) return;

        const num = parseFloat(match[1]);
        const suffix = match[2];

        let start = 0;
        const duration = 1500; // ms
        const stepTime = Math.abs(Math.floor(duration / 30));

        // Simple incrementer
        const timer = setInterval(() => {
            start += (num / 30);
            if (start >= num) {
                clearInterval(timer);
                setCount(`${num}${suffix}`);
            } else {
                // If it's a small number like 2M, show decimals, else integers
                const display = num < 50 ? start.toFixed(1) : Math.floor(start).toString();
                // Prevent showing 2.0M if original was $2M
                const formatting = numberStr.includes('$') ? `$${display}` : display;
                setCount(formatting + suffix);
            }
        }, stepTime);

        return () => clearInterval(timer);
    }, [isInView, numberStr]);

    return (
        <div
            ref={ref}
            className="group flex flex-col items-center justify-center p-8 bg-white border border-gray-100 rounded-2xl shadow-sm transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] hover:-translate-y-1 hover:border-t-4 hover:border-t-[var(--color-primary)]"
        >
            <div className="text-[clamp(36px,5vw,60px)] leading-none font-bold text-[var(--color-ink)] font-display tracking-tight mb-2">
                {isInView ? count : "0"}
            </div>
            <div className="text-center font-medium text-[var(--color-gray-text)]">
                {label}
            </div>
        </div>
    );
}
