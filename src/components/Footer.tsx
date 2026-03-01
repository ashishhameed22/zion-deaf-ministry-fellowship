"use client";

import Link from "next/link";
import { useLanguage } from "./providers/LanguageProvider";

export default function Footer() {
    const { content } = useLanguage();

    return (
        <footer className="border-t bg-white dark:bg-black">
            <div className="container mx-auto grid gap-4 px-4 py-8 md:grid-cols-3">
                <div>
                    <h3 className="text-lg font-semibold">{content.church.name}</h3>
                    <p className="text-sm text-muted-foreground">{content.church.tagline}</p>
                </div>
                <div className="text-sm">
                    <p className="font-medium">{content.footer.connect}</p>
                    <ul className="mt-2 space-y-1">
                        {content.church.socials.map((s) => (
                            <li key={s.label}>
                                <a href={s.url} target="_blank" rel="noopener" className="hover:underline">
                                    {s.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="text-sm">
                    <p className="font-medium">{content.footer.quickLinks}</p>
                    <ul className="mt-2 space-y-1">
                        <li><Link href="/about" className="hover:underline">{content.nav.about}</Link></li>
                        <li><Link href="/locations" className="hover:underline">Worships & Locations</Link></li>
                        <li><Link href="/gallery" className="hover:underline">{content.nav.gallery}</Link></li>
                        <li><Link href="/videos" className="hover:underline">{content.nav.videos}</Link></li>
                        <li><Link href="/give" className="hover:underline">{content.nav.give}</Link></li>
                        <li><Link href="/contact" className="hover:underline">{content.nav.contact}</Link></li>
                    </ul>
                </div>
            </div>
            <div className="border-t py-4 text-center text-xs text-muted-foreground">
                © {new Date().getFullYear()} {content.church.name}. {content.footer.rightsReserved}
            </div>
        </footer>
    );
}
