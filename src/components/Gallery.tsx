"use client";
import Section from "./Section";
import Image from "next/image";
import { useState } from "react";
import { useLanguage } from "./providers/LanguageProvider";

export default function Gallery() {
    const [index, setIndex] = useState(0);
    const { content } = useLanguage();
    const total = content.gallery.length;

    const goPrev = () => setIndex((current) => (current - 1 + total) % total);
    const goNext = () => setIndex((current) => (current + 1) % total);

    return (
        <Section title={content.gallerySection.title} description={content.gallerySection.description}>
            <div className="mx-auto max-w-5xl">
                <div className="relative overflow-hidden rounded-2xl bg-transparent shadow-sm">
                    <div className="aspect-[16/10] p-3 sm:p-4">
                        <div className="relative h-full w-full overflow-hidden rounded-xl bg-transparent">
                            <Image
                                src={content.gallery[index].src}
                                alt={content.gallery[index].alt}
                                fill
                                sizes="100vw"
                                className="object-contain p-2"
                            />
                        </div>
                    </div>

                    <button
                        type="button"
                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-transparent px-3 py-2 text-sm font-semibold shadow-sm backdrop-blur hover:bg-transparent"
                        onClick={goPrev}
                        aria-label={content.gallerySection.prev}
                    >
                        {content.gallerySection.prev}
                    </button>

                    <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-transparent px-3 py-2 text-sm font-semibold shadow-sm backdrop-blur hover:bg-transparent"
                        onClick={goNext}
                        aria-label={content.gallerySection.next}
                    >
                        {content.gallerySection.next}
                    </button>

                    <p className="absolute bottom-3 right-3 rounded-full bg-transparent px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur">
                        {index + 1} / {total}
                    </p>
                </div>

                <div className="mt-4 flex gap-2 overflow-x-auto pb-1 pt-[10px] pl-[10px]">
                    {content.gallery.map((item, thumbIndex) => {
                        const isActive = thumbIndex === index;
                        return (
                            <button
                                key={item.src}
                                type="button"
                                onClick={() => setIndex(thumbIndex)}
                                aria-label={`${content.gallerySection.openImage} ${thumbIndex + 1}`}
                                className={`h-16 w-24 shrink-0 rounded-md bg-transparent p-1 transition ${isActive ? "ring-2 ring-emerald-500 opacity-100" : "opacity-90 hover:opacity-100"}`}
                            >
                                <div className="relative h-full w-full overflow-hidden rounded-sm bg-transparent">
                                    <Image
                                        src={item.src}
                                        alt={item.alt}
                                        fill
                                        sizes="120px"
                                        className="object-contain p-0.5"
                                    />
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </Section>
    );
}
