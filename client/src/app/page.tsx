import Link from "next/link";
import { Button } from "@/components/Button";
import { CTABanner } from "@/components/CTABanner";
import { SectionTag } from "@/components/SectionTag";
import { StatCard } from "@/components/StatCard";
import { Ticker } from "@/components/Ticker";
import { stats, programs, achievements, partners } from "@/lib/data";

export default function Home() {
  return (
    <div className="flex flex-col">

      {/* SECTION 1.1: HERO */}
      <section className="relative overflow-hidden bg-[var(--color-ink)] pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="absolute inset-0 bg-dot-pattern opacity-10"></div>
        {/* Radial Teal Glow */}
        <div className="absolute right-0 top-0 -translate-y-1/2 translate-x-1/3 h-[800px] w-[800px] rounded-full bg-[var(--color-primary)] opacity-15 blur-[120px]"></div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8 z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

            {/* Left Col (60%) */}
            <div className="lg:col-span-7 flex flex-col gap-8">
              <SectionTag dotColor="green">India&apos;s First Public Hospital Incubator</SectionTag>

              <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl lg:text-[76px] leading-[1.1] text-balance">
                Where Healthcare Innovation Meets Impact
              </h1>

              <p className="text-lg leading-relaxed text-slate-300 max-w-2xl">
                CMI GIMS is building the next generation of MedTech startups from within India&apos;s largest government hospital &mdash; giving innovators direct access to real-world clinical environments and 40,000+ patients a month.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-2">
                <Link href="/apply">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto min-w-[200px]">
                    Apply to Incubate &rarr;
                  </Button>
                </Link>
                <Link href="/about">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto min-w-[200px]">
                    &rarr; Watch Our Story
                  </Button>
                </Link>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-10 border-t border-slate-700/50">
                {stats.map((stat, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="font-display text-3xl font-bold text-white mb-1">{stat.number}</span>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Col (40%) */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="rounded-[16px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-transform hover:-translate-y-1">
                <div className="flex items-center gap-2 mb-3">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse"></span>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Cohort 2025-26</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">Now Accepting Applications</h3>
                <p className="text-sm text-slate-400">Join our flagship program. Deadline: March 31, 2026</p>
              </div>

              <div className="rounded-[16px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-transform hover:-translate-y-1">
                <div className="text-2xl mb-3">📢</div>
                <h3 className="font-display text-xl font-bold text-white mb-2">National Startup Call</h3>
                <p className="text-sm text-slate-400">Focusing on Palliative Cancer Care. Kickoff in Feb 2026.</p>
              </div>

              <div className="rounded-[16px] border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-transform hover:-translate-y-1">
                <div className="text-2xl mb-3">🏆</div>
                <h3 className="font-display text-xl font-bold text-white mb-2">Sophrosyne raises $2M</h3>
                <p className="text-sm text-slate-400">First CMI portfolio startup to mark a major VC exit.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 1.2: TICKER */}
      <Ticker />

      {/* SECTION 1.3: IMPACT NUMBERS */}
      <section className="py-24 bg-[var(--color-off-white)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
            <SectionTag className="mb-6">Our Impact</SectionTag>
            <h2 className="text-4xl font-bold text-balance sm:text-5xl">Transforming healthcare innovation at scale</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard numberStr="40+" label="Active startups currently supported" />
            <StatCard numberStr="40K+" label="Patients per month inside GIMS" />
            <StatCard numberStr="$2M" label="Seed funding raised by Sophrosyne" />
            <StatCard numberStr="#1" label="Medical college in UP with BIRAC BIONEST" />
          </div>
        </div>
      </section>

      {/* SECTION 1.4: ABOUT WHO WE ARE */}
      <section className="bg-[var(--color-ink-mid)] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Image Placeholder */}
            <div className="relative aspect-square md:aspect-video lg:aspect-square w-full rounded-2xl overflow-hidden bg-slate-800">
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)] to-transparent opacity-80 z-10"></div>
              <div className="absolute inset-0 flex items-center justify-center z-20">
                <Button variant="white" className="rounded-full h-16 w-16 !p-0 flex items-center justify-center border-none">
                  <svg className="h-6 w-6 ml-1 text-[var(--color-primary)]" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                </Button>
              </div>
              <div className="absolute bottom-8 left-8 z-20">
                <p className="font-display font-bold text-2xl">Watch Our Story</p>
              </div>
            </div>

            {/* Right Content */}
            <div className="flex flex-col items-start gap-6">
              <SectionTag className="mb-6">Who We Are</SectionTag>
              <h2 className="text-4xl font-bold sm:text-5xl tracking-tight text-balance">
                India&apos;s boldest experiment in public hospital innovation
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed max-w-xl mb-6">
                CMI GIMS is a state government Section 8 company under the Dept. of Medical Education, UP &mdash; and India&apos;s first public hospital-based medical incubation centre.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
                <div className="flex gap-4">
                  <div className="text-3xl">🏥</div>
                  <div>
                    <h4 className="font-bold font-display text-lg mb-1">Clinical Access</h4>
                    <p className="text-sm text-slate-400">40,000+ monthly patients for real-world testing</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">🔬</div>
                  <div>
                    <h4 className="font-bold font-display text-lg mb-1">Expert Mentorship</h4>
                    <p className="text-sm text-slate-400">Stanford Biodesign, IPR Clinic, Regulatory experts</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">🤝</div>
                  <div>
                    <h4 className="font-bold font-display text-lg mb-1">Ecosystem Connections</h4>
                    <p className="text-sm text-slate-400">IIT Kanpur, IIT Mandi, IIITs, national incubators</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="text-3xl">📋</div>
                  <div>
                    <h4 className="font-bold font-display text-lg mb-1">Government-Backed</h4>
                    <p className="text-sm text-slate-400">UP Dept. of Medical Education credibility</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1.5: PROGRAMS (PREVIEW) */}
      <section className="bg-[var(--color-ink)] py-24 text-white relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <SectionTag className="mb-6">What We Offer</SectionTag>
              <h2 className="text-4xl font-bold sm:text-5xl">Programs built for MedTech founders</h2>
            </div>
            <Link href="/programs" className="text-[var(--color-primary)] font-bold hover:underline mb-2 flex items-center gap-1">
              View All Programs &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Featured Tall Card */}
            <div className="md:col-span-1 md:row-span-2 bg-[var(--color-primary)] rounded-[16px] p-8 flex flex-col justify-between group transition-transform hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 text-9xl group-hover:scale-110 transition-transform duration-500">🚀</div>
              <div className="relative z-10">
                <span className="font-display font-bold text-white/60 mb-8 block">01</span>
                <h3 className="font-display text-3xl font-bold text-white mb-4">Bio Incubation Program</h3>
                <p className="text-teal-50 leading-relaxed mb-8">{programs[0].description}</p>
                <div className="flex flex-wrap gap-2 mb-12">
                  {programs[0].tags.map(tag => (
                    <span key={tag} className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full">{tag}</span>
                  ))}
                </div>
              </div>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[var(--color-primary)] group-hover:scale-110 transition-transform z-10 mt-auto">
                &rarr;
              </div>
            </div>

            {/* Other Cards */}
            {programs.slice(1).map((program, _idx) => (
              <div key={program.id} className="bg-white/5 border border-white/10 rounded-[16px] p-8 flex flex-col group transition-transform hover:-translate-y-2 hover:border-white/20">
                <div className="flex justify-between items-start mb-6">
                  <div className="text-4xl">{program.icon}</div>
                  <span className="font-display font-bold text-white/40">{program.id}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">{program.title}</h3>
                <p className="text-sm text-slate-400 mb-6 flex-1">{program.description}</p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex flex-wrap gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider bg-white/10 text-slate-300 px-3 py-1 rounded-full">{program.tags[0]}</span>
                  </div>
                  <div className="text-white/30 group-hover:text-[var(--color-primary)] transition-colors">&rarr;</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1.6: PORTFOLIO STARTUPS PREVIEW */}
      <section className="bg-[var(--color-off-white)] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-2xl">
              <SectionTag className="mb-6">Our Portfolio</SectionTag>
              <h2 className="text-4xl font-bold sm:text-5xl">Meet the startups changing healthcare</h2>
            </div>
            <Link href="/startups" className="text-[var(--color-primary)] font-bold hover:underline mb-2">
              View All 40+ Startups &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Startup Cards placeholder */}
            {[
              { name: "Sophrosyne", sector: "Mental Health", desc: "Digital therapeutics platform for personalized depression treatment.", badge: "$2M Raised" },
              { name: "DiagnoX", sector: "Diagnostics", desc: "Non-invasive, fast turnaround diagnostic device for blood analysis.", badge: "Seed" },
              { name: "CancerNudge", sector: "Oncology", desc: "AI predictive pathways for palliative cancer care management.", badge: "Pre-seed" },
              { name: "VisionAid", sector: "Ophthalmology", desc: "Low-cost portable retinal imaging device for rural clinics.", badge: "Prototype" }
            ].map((st, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 transition-all hover:shadow-[0_20px_60px_rgba(0,0,0,0.1)] hover:-translate-y-2 flex flex-col items-start relative group">
                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity text-[var(--color-primary)]">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17l9.2-9.2M17 17V7H7" /></svg>
                </div>
                <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--color-teal-light)] to-[#aaffe4] mb-6 flex items-center justify-center font-display font-bold text-xl text-[var(--color-teal-dark)]">
                  {st.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="flex gap-2 mb-3">
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-[var(--color-teal-light)] text-[var(--color-teal-dark)] px-2 py-1 rounded">{st.sector}</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-[var(--color-accent)]/20 text-[#c2752b] px-2 py-1 rounded">{st.badge}</span>
                </div>
                <h3 className="font-display font-bold text-xl mb-2">{st.name}</h3>
                <p className="text-sm text-[var(--color-gray-text)]">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 1.8 ACHIEVEMENTS */}
      <section className="bg-[var(--color-ink)] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left Column Timeline */}
            <div>
              <SectionTag className="mb-6">Milestones</SectionTag>
              <h2 className="text-4xl font-bold sm:text-5xl mb-12">Achievements & Recognition</h2>

              <div className="flex flex-col gap-8 relative before:absolute before:left-6 before:top-2 before:bottom-0 before:w-px before:bg-white/10">
                {achievements.map((ach, i) => (
                  <div key={i} className="relative pl-16">
                    <div className="absolute left-0 w-12 h-12 rounded-full bg-white/10 border-4 border-[var(--color-ink)] flex items-center justify-center text-xl z-10">
                      {ach.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-primary)] mb-1">{ach.year}</span>
                      <h3 className="font-display font-bold text-xl text-white mb-2">{ach.title}</h3>
                      <p className="text-slate-400 text-sm">{ach.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column Grid */}
            <div className="lg:mt-24 bg-white/5 border border-white/10 rounded-2xl p-8 lg:p-12">
              <h3 className="font-display text-2xl font-bold mb-8 text-center text-white">Collaborators & Partners</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {partners.slice(0, 9).map((p, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 h-24 flex items-center justify-center rounded-xl transition-all hover:bg-white/10 hover:scale-105 p-4 text-center">
                    <span className="font-bold text-sm text-slate-300 font-display">{p}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      <CTABanner />

    </div>
  );
}
