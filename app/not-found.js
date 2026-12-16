import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";

export const metadata = {
    title: "Page not found",
    description: "This page could not be found. Explore Cyprian Obi’s work or get in touch.",
    robots: { index: false, follow: true },
};

export default function NotFound() {
    return (
        <div className="section-shell mx-auto flex min-h-svh flex-col">
            <a href="#not-found-content" className="skip-link fixed left-4 top-[-100px] z-50 p-4 text-background">
                Skip to content
            </a>
            <header className="flex min-h-[82px] items-center justify-between gap-6 border-b border-line">
                <Link href="/" className="text-[24px] font-semibold tracking-[-0.06em]">Cyprian Obi</Link>
                <span className="font-mono text-[11px] text-muted">Portfolio / 404</span>
            </header>
            <main id="not-found-content" className="grid flex-1 items-center gap-10 py-16 md:grid-cols-[1.1fr_1fr] md:gap-16 md:py-24">
                <div className="relative border-b border-line pb-8 md:border-b-0 md:border-r md:pb-0 md:pr-12" aria-hidden="true">
                    <span className="block text-[clamp(120px,24vw,320px)] font-medium leading-[0.85] tracking-[-0.09em] text-accent">404</span>
                    <div className="mt-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-muted">
                        <span>End of this path</span><Plus size={24} strokeWidth={1} />
                    </div>
                </div>
                <div className="max-w-[460px]">
                    <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.15em] text-muted">Page not found</p>
                    <h1 className="text-[clamp(36px,5vw,64px)] leading-[1.05] tracking-[-0.06em]">This page<br />isn’t here.</h1>
                    <p className="mt-6 max-w-[360px] text-sm leading-[1.8] text-muted">
                        The link may have changed, or the address may be incomplete.
                        My work and contact details are a click away.
                    </p>
                    <nav aria-label="Find your way back" className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-5">
                        <Link href="/" className="inline-flex min-h-12 items-center gap-5 bg-accent px-5 py-3 text-sm text-background transition-opacity hover:opacity-80">
                            Back to home <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                        <Link href="/#projects" className="inline-flex min-h-12 items-center gap-2 border-b border-line text-sm transition-colors hover:border-accent hover:text-accent">
                            Explore my work <ArrowUpRight size={16} aria-hidden="true" />
                        </Link>
                    </nav>
                </div>
            </main>
            <footer className="flex flex-wrap items-center justify-between gap-5 border-t border-line py-6 font-mono text-[11px] text-muted">
                <span>Nigeria · UTC+1</span>
                <Link href="/#contact" className="inline-flex min-h-11 items-center gap-2 hover:text-accent">
                    Let’s talk <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
            </footer>
        </div>
    );
}
