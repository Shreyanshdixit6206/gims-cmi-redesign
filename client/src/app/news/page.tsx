"use client";

import { SectionTag } from "@/components/SectionTag";

const newsItems = [
    { id: 1, type: "Press Coverage", source: "Economic Times", date: "Feb 12, 2026", title: "GIMS Incubator hits 40 startup milestone in under 2 years", excerpt: "The state-backed facility has become a magnet for healthcare innovation in UP..." },
    { id: 2, type: "Achievement", source: "BIRAC", date: "Jan 28, 2026", title: "CMI GIMS ranked among Top 14 BioNEST incubators nationally", excerpt: "In the latest annual rankings, the first public hospital incubator enters the top tier..." },
    { id: 3, type: "Event", source: "Internal", date: "Jan 15, 2026", title: "Sophrosyne secures $2M Seed from tier-1 VCs", excerpt: "A major win for the MedTech ecosystem as mental health startup scales..." },
    { id: 4, type: "Press Coverage", source: "Times of India", date: "Dec 05, 2025", title: "How UP's largest hospital is building medical devices of the future", excerpt: "Inside the Stanford Biodesign lab at GIMS Greater Noida..." },
    { id: 5, type: "Blog", source: "Dr. Rahul Singh", date: "Nov 20, 2025", title: "Why clinical immersion is the missing link in Indian MedTech", excerpt: "Creating devices in isolation leads to 90% failure rates upon clinical deployment..." },
    { id: 6, type: "Event", source: "Internal", date: "Oct 10, 2025", title: "Demo Day 2025 sees record investor turnout", excerpt: "Over 45 institutional investors attended the cohort pitch sessions..." }
];

export default function NewsPage() {
    return (
        <div className="flex flex-col bg-[var(--color-off-white)] min-h-screen">

            {/* SECTION: Hero */}
            <section className="bg-[var(--color-ink)] py-24 text-white">
                <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
                    <SectionTag className="mb-6">News & Media</SectionTag>
                    <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl leading-[1.1] text-balance mb-6">
                        Stories of innovation from within GIMS
                    </h1>
                </div>
            </section>

            {/* SECTION: Filter Tabs (Visual Only for now) */}
            <div className="border-b border-gray-200 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="flex gap-8 overflow-x-auto hide-scrollbar text-sm font-bold uppercase tracking-wider text-slate-500 py-4">
                        <button className="text-[var(--color-primary)] border-b-2 border-[var(--color-primary)] pb-4 -mb-[18px]">All</button>
                        <button className="hover:text-slate-800 transition-colors pb-4 -mb-[18px]">Press Coverage</button>
                        <button className="hover:text-slate-800 transition-colors pb-4 -mb-[18px]">Achievements</button>
                        <button className="hover:text-slate-800 transition-colors pb-4 -mb-[18px]">Events</button>
                        <button className="hover:text-slate-800 transition-colors pb-4 -mb-[18px]">Blogs</button>
                    </div>
                </div>
            </div>

            {/* SECTION: News Grid */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {newsItems.map(item => (
                            <div key={item.id} className="bg-white border border-gray-100 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all hover:-translate-y-2 flex flex-col group cursor-pointer">

                                <div className="h-48 bg-slate-100 relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-ink-mid)] to-[var(--color-teal-dark)] opacity-80 mix-blend-multiply group-hover:scale-105 transition-transform duration-500"></div>
                                    <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full">
                                        {item.type}
                                    </div>
                                </div>

                                <div className="p-8 flex flex-col flex-1">
                                    <div className="flex justify-between items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                                        <span>{item.source}</span>
                                        <span>{item.date}</span>
                                    </div>
                                    <h3 className="font-display font-bold text-2xl text-[var(--color-ink)] mb-4 leading-snug group-hover:text-[var(--color-primary)] transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-600 mb-6 flex-1">
                                        {item.excerpt}
                                    </p>

                                    <div className="text-[var(--color-primary)] font-bold text-sm tracking-wide mt-auto flex items-center gap-2 group-hover:gap-3 transition-all">
                                        Read More <span>&rarr;</span>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* SECTION: Featured Pull Quote */}
            <section className="bg-[var(--color-primary)] py-24 text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-dot-pattern opacity-20"></div>
                <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center relative z-10">
                    <div className="text-6xl text-white/30 font-display font-black mb-4">&quot;</div>
                    <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight text-balance mb-8">
                        GIMS Bio Incubation is fundamentally altering how medical devices move from the drawing board to the patient ward.
                    </h2>
                    <p className="font-bold text-teal-100 tracking-widest uppercase text-sm">
                        &mdash; Economic Times, 2026
                    </p>
                </div>
            </section>

            {/* SECTION: Newsletter */}
            <section className="py-24 bg-white">
                <div className="mx-auto max-w-3xl px-6 lg:px-8 text-center">
                    <h2 className="font-display text-4xl font-bold mb-4">Stay updated</h2>
                    <p className="text-slate-500 mb-8 text-lg">Subscribe to our newsletter for the latest startup news, funding announcements, and clinical challenges.</p>

                    <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Your email address" required className="flex-1 px-6 py-4 rounded-full border border-gray-200 focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]" />
                        <button className="bg-[var(--color-ink)] text-white font-bold px-8 py-4 rounded-full hover:bg-[var(--color-primary)] transition-colors">
                            Subscribe
                        </button>
                    </form>
                </div>
            </section>

        </div>
    );
}
