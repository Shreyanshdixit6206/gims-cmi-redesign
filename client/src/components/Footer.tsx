import Link from "next/link";
import { contact } from "@/lib/data";

export function Footer() {
    return (
        <footer className="bg-[var(--color-ink)] pt-20 pb-10 text-[var(--color-gray-light)]">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">

                    {/* Brand Col */}
                    <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded bg-[var(--color-primary)] text-white font-bold font-display">
                                CMI
                            </div>
                            <div className="flex flex-col">
                                <span className="font-display font-bold text-white">GIMS Bio Incubation</span>
                            </div>
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-slate-400">
                            India&apos;s first public hospital-based medical incubation centre. Building the next generation of healthcare startups from within the clinical trenches.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-display text-lg font-bold text-white">Quick Links</h3>
                        <ul className="flex flex-col gap-3 text-sm text-slate-400">
                            <li><Link href="/about" className="hover:text-[var(--color-primary)] transition-colors">About Us</Link></li>
                            <li><Link href="/programs" className="hover:text-[var(--color-primary)] transition-colors">Our Programs</Link></li>
                            <li><Link href="/startups" className="hover:text-[var(--color-primary)] transition-colors">Portfolio Startups</Link></li>
                            <li><Link href="/news" className="hover:text-[var(--color-primary)] transition-colors">News & Media</Link></li>
                            <li><Link href="/contact" className="hover:text-[var(--color-primary)] transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-display text-lg font-bold text-white">Resources</h3>
                        <ul className="flex flex-col gap-3 text-sm text-slate-400">
                            <li><Link href="/apply" className="hover:text-[var(--color-primary)] transition-colors">Apply to Incubate</Link></li>
                            <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Mentor Network</a></li>
                            <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Clinical Pathways</a></li>
                            <li><a href="#" className="hover:text-[var(--color-primary)] transition-colors">Problem Bank FAQs</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="flex flex-col gap-4">
                        <h3 className="font-display text-lg font-bold text-white">Contact Us</h3>
                        <ul className="flex flex-col gap-3 text-sm text-slate-400">
                            <li className="flex gap-2">
                                <span className="shrink-0 text-[var(--color-primary)]">📍</span>
                                <span className="leading-snug">{contact.address}</span>
                            </li>
                            <li className="flex gap-2">
                                <span className="shrink-0 text-[var(--color-primary)]">✉️</span>
                                <a href={`mailto:${contact.emails[0]}`} className="hover:text-white transition-colors">{contact.emails[0]}</a>
                            </li>
                            <li className="flex gap-2">
                                <span className="shrink-0 text-[var(--color-primary)]">📞</span>
                                <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                                    {contact.whatsapp}
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-slate-700/50 pt-8 sm:flex-row">
                    <p className="text-xs text-slate-500">
                        &copy; {new Date().getFullYear()} CMI GIMS Bio Incubation. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <a href={contact.social.linkedin} className="text-slate-500 hover:text-white transition-colors">LinkedIn</a>
                        <a href={contact.social.twitter} className="text-slate-500 hover:text-white transition-colors">Twitter</a>
                        <a href={contact.social.youtube} className="text-slate-500 hover:text-white transition-colors">YouTube</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
