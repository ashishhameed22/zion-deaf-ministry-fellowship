"use client";

import Section from "./Section";
import { useLanguage } from "./providers/LanguageProvider";

function Video({ id, title }: { id: string; title: string }) {
    return (
        <div className="relative w-full overflow-hidden rounded-lg border" style={{ paddingTop: "56.25%" }}>
            <iframe
                className="absolute left-0 top-0 h-full w-full"
                src={`https://www.youtube-nocookie.com/embed/${id}`}
                title={title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
            />
        </div>
    );
}

export default function Videos() {
    const { content } = useLanguage();

    return (
        <Section title={content.videosSection.title} description={content.videosSection.description}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {content.videos.map((v) => (
                    <div key={v.id}>
                        <Video id={v.id} title={v.title || "ZDMF Video"} />
                        {v.title && <p className="mt-2 text-sm text-muted-foreground">{v.title}</p>}
                    </div>
                ))}
            </div>
        </Section>
    );
}
