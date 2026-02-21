import { SectionTag } from "@/components/SectionTag";
import { CTABanner } from "@/components/CTABanner";

export default function AboutPage() {
    return (
        <div className="flex flex-col bg-[var(--color-off-white)]">

            {/* SECTION: Hero */}
            <section className="bg-[var(--color-ink)] py-24 text-white">
                <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
                    <SectionTag className="mb-6">Our Story</SectionTag>
                    <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-[76px] leading-[1.1] text-balance mb-6">
                        Built from within the hospital. Designed for real impact.
                    </h1>
                    <p className="text-xl text-[#E67E22] max-w-2xl mx-auto">
                        CMI GIMS is bridging the gap between clinical challenges and entrepreneurial solutions.
                    </p>
                </div>
            </section>

            {/* SECTION: Mission & Vision */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                        <div className="bg-white p-10 rounded-3xl border border-gray-100 shadow-sm">
                            <div className="text-4xl mb-6">🎯</div>
                            <h2 className="font-display text-3xl font-bold mb-4">Our Mission</h2>
                            <p className="text-slate-600 text-lg leading-relaxed">
                                To empower healthcare innovators by providing direct access to clinical environments, expert mentorship, and vital resources. We aim to accelerate the development of solutions that address pressing public health needs.
                            </p>
                        </div>
                        <div className="bg-[var(--color-primary)] text-white p-10 rounded-3xl shadow-lg relative overflow-hidden">
                            <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-10">
                                <svg width="200" height="200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>
                            </div>
                            <div className="text-4xl mb-6 relative z-10">👁️</div>
                            <h2 className="font-display text-3xl font-bold mb-4 relative z-10">Our Vision</h2>
                            <p className="text-teal-50 text-lg leading-relaxed relative z-10">
                                To become India&apos;s premier hub for MedTech innovation, where the next generation of healthcare breakthroughs are born, validated, and scaled from within the public healthcare system itself.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION: Leadership */}
            <section className="bg-[var(--color-ink-mid)] py-24 text-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <SectionTag className="mb-6">Leadership</SectionTag>
                        <h2 className="text-4xl font-bold sm:text-5xl">The minds behind the mission</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">

                        <div className="flex flex-col items-center bg-white/5 border border-white/10 rounded-2xl p-8 text-center transition-transform hover:-translate-y-2">
                            <div className="w-32 h-32 rounded-full bg-slate-700 mb-6 flex items-center justify-center text-4xl overflow-hidden">
                                {/* Placeholder for Dr. Rahul Singh */}
                                👨‍⚕️
                            </div>
                            <h3 className="font-display text-2xl font-bold mb-2">Dr. Rahul Singh</h3>
                            <p className="text-[var(--color-primary)] font-bold tracking-wide uppercase text-sm mb-4">CEO, CMI</p>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Spearheading the innovation agenda at CMI, Dr. Singh brings years of clinical and administrative experience to bridge the gap between startups and healthcare delivery.
                            </p>
                        </div>

                        <div className="flex flex-col items-center bg-white/5 border border-white/10 rounded-2xl p-8 text-center transition-transform hover:-translate-y-2">
                            <div className="w-32 h-32 rounded-full bg-slate-700 mb-6 flex items-center justify-center text-4xl overflow-hidden">
                                {/* Placeholder for Brig. (Dr.) Rakesh Kumar Gupta */}
                                👨‍⚕️
                            </div>
                            <h3 className="font-display text-2xl font-bold mb-2">Brig. (Dr.) Rakesh Kumar Gupta</h3>
                            <p className="text-[var(--color-primary)] font-bold tracking-wide uppercase text-sm mb-4">Director, GIMS</p>
                            <p className="text-slate-400 text-sm leading-relaxed">
                                Under his leadership, GIMS has transformed into a hub of medical excellence, now opening its doors to nurture the entrepreneurial ecosystem in healthcare.
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            {/* SECTION: Our Model */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <SectionTag className="mb-6">The Process</SectionTag>
                        <h2 className="text-4xl font-bold sm:text-5xl text-[var(--color-ink)]">How we build</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                        {/* Connecting Line (Desktop) */}
                        <div className="hidden md:block absolute top-[60px] left-[16%] right-[16%] h-0.5 bg-gray-200 z-0"></div>

                        {[
                            { step: "1", title: "Identify Problem", desc: "We source real clinical pain points directly from our 40,000+ monthly OPD visits and internal physicians." },
                            { step: "2", title: "Validate Clinically", desc: "Startups build and test prototypes directly in the hospital environment alongside medical experts." },
                            { step: "3", title: "Scale Innovation", desc: "We provide funding pathways, regulatory support (CDSCO), and IP filing to bring products to market." }
                        ].map((phase, i) => (
                            <div key={i} className="relative z-10 flex flex-col items-center text-center">
                                <div className="w-16 h-16 rounded-full bg-[var(--color-primary)] flex items-center justify-center font-display font-bold text-2xl text-white mb-6 ring-8 ring-[var(--color-off-white)]">
                                    {phase.step}
                                </div>
                                <h3 className="font-display text-2xl font-bold mb-4">{phase.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{phase.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <CTABanner />
        </div>
    );
}
