"use client";
import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "./providers/LanguageProvider";

export default function Header() {
    const [open, setOpen] = useState(false);
    const { content } = useLanguage();

    const nav = [
        { href: "#about", label: content.nav.about },
        { href: "#locations", label: "Worships & Locations" },
        { href: "#gallery", label: content.nav.gallery },
        { href: "#videos", label: content.nav.videos },
        { href: "#give", label: content.nav.give },
        { href: "#contact", label: content.nav.contact },
    ];

    return (
        <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-black/70">
            <div className="container mx-auto flex items-center justify-between px-4 py-3">
                <Link href="/" className="font-semibold text-xl">
                    {content.church.shortName}
                </Link>
                <nav className="hidden gap-6 md:flex" aria-label="Primary">
                    {nav.map((item) => (
                        <a key={item.href} href={item.href} className="hover:text-indigo-600">
                            {item.label}
                        </a>
                    ))}
                    <div className="ml-4 flex gap-3">
                        <Link href="/give" className="rounded-md bg-emerald-600 px-3 py-1.5 text-white hover:bg-emerald-700">
                            {content.nav.give}
                        </Link>
                        <Link href="/contact" className="rounded-md border px-3 py-1.5 hover:bg-muted">
                            {content.nav.contact}
                        </Link>
                    </div>
                </nav>
                <button
                    aria-label="Toggle menu"
                    className="md:hidden inline-flex items-center rounded p-2 hover:bg-muted"
                    onClick={() => setOpen((v) => !v)}
                    aria-expanded={open}
                    aria-controls="mobile-menu"
                >
                    <span className="i-heroicons-bars-3 w-6 h-6">≡</span>
                </button>
            </div>
            {open && (
                <div id="mobile-menu" className="md:hidden border-t bg-background">
                    <nav className="container mx-auto flex flex-col gap-2 px-4 py-3">
                        {nav.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="py-2 hover:text-indigo-600"
                                onClick={() => setOpen(false)}
                            >
                                {item.label}
                            </a>
                        ))}
                        <div className="mt-2 grid grid-cols-2 gap-2">
                            <Link href="/give" className="rounded-md bg-emerald-600 px-3 py-2 text-center text-white hover:bg-emerald-700" onClick={() => setOpen(false)}>
                                {content.nav.give}
                            </Link>
                            <Link href="/contact" className="rounded-md border px-3 py-2 text-center hover:bg-muted" onClick={() => setOpen(false)}>
                                {content.nav.contact}
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}
