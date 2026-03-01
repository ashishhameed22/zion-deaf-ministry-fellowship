"use client";

import { useLanguage } from "./providers/LanguageProvider";

export default function Hero() {
    const { content } = useLanguage();

    return (
        <section className="relative isolate overflow-hidden bg-gradient-to-b from-indigo-50 to-white dark:from-indigo-950/20 dark:to-black">
            <div className="container mx-auto px-4 py-20">
                <div className="mx-auto max-w-3xl text-center">
                    <h1 className="bg-gradient-to-r from-indigo-600 to-emerald-600 bg-clip-text text-4xl font-extrabold leading-tight tracking-tight text-transparent sm:text-5xl lg:text-6xl">
                        {content.church.name}
                    </h1>
                    <p className="mt-4 text-lg text-muted-foreground">{content.church.tagline}</p>
                    <div className="mt-8 flex items-center justify-center gap-4">
                        <a href="#give" className="rounded-md bg-emerald-600 px-5 py-3 text-white hover:bg-emerald-700">
                            {content.hero.give}
                        </a>
                        <a href="#contact" className="rounded-md border px-5 py-3 hover:bg-muted">
                            {content.hero.contact}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
