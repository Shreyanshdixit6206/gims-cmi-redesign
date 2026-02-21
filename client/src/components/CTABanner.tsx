import Link from "next/link";
import { Button } from "./Button";

export function CTABanner() {
    return (
        <section className="relative overflow-hidden bg-[var(--color-primary)] py-24 text-white">
            {/* Background Texture */}
            <div className="absolute inset-0 bg-dot-pattern opacity-30 mix-blend-overlay"></div>

            <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
                <h2 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
                    Ready to innovate from inside India&apos;s largest public hospital?
                </h2>
                <p className="mx-auto mb-10 max-w-2xl text-lg text-teal-50 sm:text-xl">
                    Join 40+ startups already building the future of healthcare with CMI GIMS. Applications are open.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/apply">
                        <Button variant="white" size="lg" className="w-full sm:w-auto min-w-[200px] text-lg font-bold">
                            Apply Now &rarr;
                        </Button>
                    </Link>
                    <Link href="/contact">
                        <Button variant="ghost" size="lg" className="w-full sm:w-auto min-w-[200px] text-lg">
                            Talk to Us
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
