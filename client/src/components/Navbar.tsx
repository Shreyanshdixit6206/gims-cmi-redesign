"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./Button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
    { name: "About", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Startups", href: "/startups" },
    { name: "News", href: "/news" },
    { name: "Contact", href: "/contact" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 z-50 w-full transition-all duration-300",
                    scrolled
                        ? "bg-white/90 backdrop-blur-md shadow-sm h-[76px]"
                        : "bg-white/50 backdrop-blur-sm h-[86px]"
                )}
            >
                <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6 lg:px-8">
                    {/* Logo Section */}
                    <Link href="/" className="flex items-center gap-4 group">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded bg-[var(--color-primary)] text-white font-bold font-display text-xl transition-transform group-hover:scale-105">
                            CMI
                        </div>
                        <div className="flex flex-col">
                            <span className="font-display text-lg font-bold leading-tight text-[var(--color-ink)]">
                                GIMS Bio Incubation
                            </span>
                            <span className="text-xs font-medium text-[var(--color-gray-text)]">
                                Centre for Medical Innovation
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-[var(--color-primary)]",
                                    pathname === link.href ? "text-[var(--color-primary)] font-bold" : "text-[var(--color-ink-mid)]"
                                )}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link href="/apply">
                            <Button size="sm" className="rounded-full shadow-md">
                                Apply Now &rarr;
                            </Button>
                        </Link>
                    </nav>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-[var(--color-ink)]"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <Menu size={28} />
                    </button>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className="fixed inset-0 z-[60] flex flex-col bg-white px-6 py-6 md:hidden animate-in fade-in slide-in-from-top-full duration-300">
                    <div className="flex justify-between items-center mb-12">
                        <Link href="/" className="flex items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
                            <div className="flex h-10 w-10 items-center justify-center rounded bg-[var(--color-primary)] text-white font-bold font-display">
                                CMI
                            </div>
                            <span className="font-display font-bold text-[var(--color-ink)]">GIMS Bio Incubation</span>
                        </Link>
                        <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-[var(--color-ink)]">
                            <X size={32} />
                        </button>
                    </div>

                    <nav className="flex flex-col gap-6 text-center mt-8">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="text-2xl font-display font-bold text-[var(--color-ink-mid)] hover:text-[var(--color-primary)]"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link href="/apply" onClick={() => setMobileMenuOpen(false)} className="mt-8">
                            <Button size="lg" className="w-full rounded-full">
                                Apply Now &rarr;
                            </Button>
                        </Link>
                    </nav>
                </div>
            )}
        </>
    );
}
