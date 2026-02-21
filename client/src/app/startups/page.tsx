"use client";

import { useState } from "react";
import { SectionTag } from "@/components/SectionTag";
import { CTABanner } from "@/components/CTABanner";

const filterCategories = ["All", "MedTech", "AI Health", "Diagnostics", "Oncology", "Mental Health", "Devices"];

const portfolio = [
    { name: "Sophrosyne", sector: "Mental Health", stage: "Revenue", desc: "Digital therapeutics platform for personalized depression treatment.", funding: "$2M Raised", featured: true },
    { name: "DiagnoX", sector: "Diagnostics", stage: "Prototype", desc: "Non-invasive, fast turnaround diagnostic device for blood analysis.", funding: "Seed" },
    { name: "CancerNudge", sector: "Oncology", stage: "Idea", desc: "AI predictive pathways for palliative cancer care management.", funding: "Pre-seed" },
    { name: "VisionAid", sector: "Devices", stage: "Prototype", desc: "Low-cost portable retinal imaging device for rural clinics.", funding: "Grant" },
    { name: "AI HealthLink", sector: "AI Health", stage: "Revenue", desc: "Automated triaging system integrated with hospital EMRs.", funding: "Series A" },
    { name: "OsteoFix", sector: "MedTech", stage: "Idea", desc: "Biodegradable orthopedic implants for faster recovery.", funding: "Bootstrapped" },
    { name: "NeuroSync", sector: "Mental Health", stage: "Prototype", desc: "Wearable EEG monitor for early detection of neurological anomalies.", funding: "Pre-seed" },
    { name: "RespiraTech", sector: "Devices", stage: "Revenue", desc: "Affordable CPAP devices built specifically for rural deployments.", funding: "Seed" },
];

export default function StartupsPage() {
    const [activeFilter, setActiveFilter] = useState("All");

    const filteredStartups = activeFilter === "All"
        ? portfolio
        : portfolio.filter(s => s.sector === activeFilter);

    return (
        <div className="flex flex-col bg-[var(--color-off-white)] min-h-screen">

            {/* SECTION: Hero */}
            <section className="bg-[var(--color-ink)] pt-32 pb-24 text-white">
                <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
                    <SectionTag className="mb-6">Our Portfolio</SectionTag>
                    <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-[76px] leading-[1.1] text-balance mb-6">
                        40+ startups. One mission.<br />Better healthcare for India.
                    </h1>
                </div>
            </section>

            {/* SECTION: Filter Bar */}
            <div className="sticky top-[76px] lg:top-[86px] z-40 bg-white/80 backdrop-blur-md border-b border-gray-200 py-4 shadow-sm">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-2 snap-x">
                        {filterCategories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setActiveFilter(cat)}
                                className={`snap-start shrink-0 px-4 py-2 rounded-full text-sm font-bold transition-colors ${activeFilter === cat
                                    ? "bg-[var(--color-primary)] text-white shadow-md cursor-default"
                                    : "bg-white text-slate-600 border border-gray-200 hover:bg-gray-50 cursor-pointer"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* SECTION: Startups Grid */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    {/* Success Spotlight */}
                    {activeFilter === "All" && (
                        <div className="mb-16 bg-[var(--color-ink-mid)] rounded-3xl p-8 lg:p-12 flex flex-col md:flex-row gap-10 items-center justify-between text-white shadow-xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-[var(--color-primary)] opacity-20 blur-[80px] rounded-full"></div>
                            <div className="relative z-10 md:w-1/2">
                                <SectionTag className="mb-6">Success Spotlight</SectionTag>
                                <h2 className="text-4xl font-display font-bold mb-4">Sophrosyne</h2>
                                <p className="text-lg text-slate-300 leading-relaxed max-w-xl">
                                    From an idea born in our clinical corridors to raising a $2M seed round, Sophrosyne represents the pinnacle of what public-private innovation can achieve in mental health scale-ups.
                                </p>
                            </div>
                            <div className="relative z-10 w-full md:w-auto flex flex-col items-center bg-white/10 backdrop-blur-md border border-white/20 p-8 rounded-2xl">
                                <span className="font-display text-5xl font-black text-[var(--color-primary)] mb-2">$2M</span>
                                <span className="text-sm font-bold uppercase tracking-widest text-slate-300">Seed Funding Raised</span>
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredStartups.map((st, i) => (
                            <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 transition-all hover:shadow-xl hover:-translate-y-2 flex flex-col items-start h-full group">
                                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 mb-6 flex items-center justify-center font-display font-bold text-2xl text-[var(--color-teal-dark)] shadow-inner">
                                    {st.name.substring(0, 2).toUpperCase()}
                                </div>

                                <div className="flex flex-wrap gap-2 mb-4">
                                    <span className="text-[10px] uppercase font-bold tracking-widest bg-[var(--color-teal-light)] text-[var(--color-teal-dark)] px-2.5 py-1 rounded-sm">{st.sector}</span>
                                    <span className="text-[10px] uppercase font-bold tracking-widest bg-[var(--color-accent)]/10 text-amber-700 px-2.5 py-1 rounded-sm border border-amber-200">{st.stage}</span>
                                </div>

                                <h3 className="font-display font-extrabold text-2xl mb-3 text-[var(--color-ink)] group-hover:text-[var(--color-primary)] transition-colors">{st.name}</h3>
                                <p className="text-sm text-slate-600 mb-6 flex-1">{st.desc}</p>

                                {st.funding && (
                                    <div className="mt-auto flex items-center gap-2 pt-4 border-t border-gray-100 w-full text-sm font-bold text-[var(--color-ink-mid)]">
                                        <span className="opacity-50">Funding:</span> {st.funding}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {filteredStartups.length === 0 && (
                        <div className="text-center py-24 text-slate-500 text-lg">
                            No startups found in this category yet.
                        </div>
                    )}
                </div>
            </section>

            <CTABanner />

        </div>
    );
}
