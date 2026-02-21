import React from 'react';

export function Ticker() {
    const items = [
        "BIRAC BIONEST Top 14 Nationally",
        "Stanford Biodesign Collaboration",
        "India's First OPD-Based Startup Clinic",
        "IIT Kanpur",
        "IIT Mandi",
        "IIIT Partnerships",
        "Mahakumbh & Bharat Mandapam",
        "40+ Active Startups",
        "$2M Raised",
    ];

    return (
        <div className="w-full overflow-hidden bg-[var(--color-primary)] py-4">
            <div className="flex w-fit animate-[ticker_30s_linear_infinite]">
                {/* Double the array for seamless infinite looping */}
                {[...items, ...items].map((item, i) => (
                    <div key={i} className="flex items-center whitespace-nowrap">
                        <span className="mx-6 text-sm font-bold uppercase tracking-[2px] text-white font-display">
                            {item}
                        </span>
                        <span className="text-white/50">•</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
