import { SectionTag } from "@/components/SectionTag";
import { CTABanner } from "@/components/CTABanner";
import Link from "next/link";
import { programs } from "@/lib/data";

export default function ProgramsPage() {
    return (
        <div className="flex flex-col bg-[var(--color-off-white)]">

            {/* SECTION: Hero */}
            <section className="bg-[var(--color-ink)] py-24 text-white">
                <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
                    <SectionTag className="mb-6">Our Programs</SectionTag>
                    <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl leading-[1.1] text-balance mb-6">
                        End-to-end support for healthcare innovators
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        From validated clinical needs to regulatory approvals, we provide the environment and expertise MedTech startups need.
                    </p>
                </div>
            </section>

            {/* SECTION: Programs Grid */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {/* Bio Incubation - Full Width Feature */}
                        <div className="col-span-1 md:col-span-2 lg:col-span-3 bg-[var(--color-primary)] rounded-3xl p-10 flex flex-col md:flex-row gap-10 items-center justify-between shadow-xl text-white relative overflow-hidden group">
                            <div className="absolute -right-20 -top-20 opacity-10 text-[300px] leading-none select-none group-hover:scale-110 transition-transform duration-700">{programs[0].icon}</div>
                            <div className="relative z-10 flex flex-col gap-6 md:w-2/3">
                                <div className="flex items-center gap-4 border-b border-white/20 pb-6 mb-2">
                                    <span className="font-display text-6xl font-black text-white/50">{programs[0].id}</span>
                                    <h2 className="font-display text-4xl lg:text-5xl font-bold">{programs[0].title}</h2>
                                </div>
                                <p className="text-lg lg:text-xl text-teal-50 max-w-3xl leading-relaxed">{programs[0].description}</p>
                                <div className="flex flex-wrap gap-3 mt-4">
                                    {programs[0].tags.map(tag => (
                                        <span key={tag} className="text-sm font-bold uppercase tracking-wider bg-white/20 px-4 py-2 rounded-full">{tag}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="relative z-10 w-full md:w-auto mt-6 md:mt-0">
                                <Link href="/apply" className="inline-flex items-center justify-center w-full md:w-auto px-8 py-4 bg-white text-[var(--color-primary)] rounded-full font-bold text-lg hover:bg-gray-50 transition-colors shadow-lg hover:shadow-xl hover:-translate-y-1">
                                    Apply for Cohort &rarr;
                                </Link>
                            </div>
                        </div>

                        {/* Remaining Programs */}
                        {programs.slice(1).map((program) => (
                            <div key={program.id} className="bg-white border border-gray-200 rounded-3xl p-8 flex flex-col shadow-sm transition-transform hover:-translate-y-2 hover:shadow-lg group">
                                <div className="flex justify-between items-start mb-8">
                                    <div className="text-5xl">{program.icon}</div>
                                    <span className="font-display text-3xl font-black text-gray-200">{program.id}</span>
                                </div>
                                <h3 className="font-display text-2xl font-bold mb-4 text-[var(--color-ink)] group-hover:text-[var(--color-primary)] transition-colors">{program.title}</h3>
                                <p className="text-slate-600 mb-8 flex-1 leading-relaxed">{program.description}</p>
                                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-gray-100">
                                    {program.tags.map(tag => (
                                        <span key={tag} className="text-xs font-bold uppercase tracking-wider bg-[var(--color-teal-light)] text-[var(--color-teal-dark)] px-3 py-1.5 rounded-md">{tag}</span>
                                    ))}
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* SECTION: Process Timeline */}
            <section className="bg-[var(--color-ink-mid)] py-24 text-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <SectionTag className="mb-6">Timeline</SectionTag>
                        <h2 className="text-4xl font-bold sm:text-5xl">The Incubation Journey</h2>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-4 justify-between items-center lg:items-start relative">
                        {/* Horizontal line for desktop */}
                        <div className="hidden lg:block absolute top-6 left-12 right-12 h-0.5 bg-slate-700/50 z-0"></div>

                        {[
                            { label: "Apply", desc: "Submit application form online" },
                            { label: "Screening", desc: "Pitch to internal screening committee" },
                            { label: "Onboarding", desc: "Sign agreements and workspace allocation" },
                            { label: "Incubation", desc: "12-month program with clinical validation" },
                            { label: "Demo Day", desc: "Present to external investors and VC network" }
                        ].map((step, i) => (
                            <div key={i} className="flex flex-col items-center text-center w-full max-w-[200px] relative z-10 mx-auto mb-8 lg:mb-0">
                                <div className="w-12 h-12 rounded-full bg-[var(--color-ink)] border-2 border-[var(--color-primary)] flex items-center justify-center font-bold text-[var(--color-primary)] mb-6 ring-4 ring-[var(--color-ink-mid)] shadow-[0_0_15px_rgba(0,168,150,0.5)]">
                                    {i + 1}
                                </div>
                                <h3 className="font-display font-bold text-lg mb-2">{step.label}</h3>
                                <p className="text-sm text-slate-400">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTABanner />

        </div>
    );
}
