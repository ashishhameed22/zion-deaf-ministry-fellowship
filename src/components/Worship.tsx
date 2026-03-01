"use client";

import Section from "./Section";
import Card from "./ui/Card";
import { useLanguage } from "./providers/LanguageProvider";

function formatDate(iso: string, locale: string) {
    const d = new Date(iso);
    return d.toLocaleString(locale, {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

export default function Worship({ limit }: { limit?: number }) {
    const { content } = useLanguage();

    const upcoming = content.events
        .filter((e) => new Date(e.date) > new Date())
        .sort((a, b) => +new Date(a.date) - +new Date(b.date));

    const list = typeof limit === "number" ? upcoming.slice(0, limit) : upcoming;

    return (
        <Section
            title={content.worshipSection.title}
            description={content.worshipSection.description}
        >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {list.map((ev) => {
                    const loc = content.locations.find((location) => location.id === ev.locationId);
                    return (
                        <Card key={ev.id} title={ev.title}>
                            <p className="text-sm text-muted-foreground">{formatDate(ev.date, content.locale)}</p>
                            <p className="mt-2 text-sm">{loc ? `${loc.name} • ${loc.city}` : content.worshipSection.tba}</p>
                            {ev.description && (
                                <p className="mt-2 text-sm text-muted-foreground">{ev.description}</p>
                            )}
                        </Card>
                    );
                })}
            </div>
            <div className="mt-8 text-center">
                <a href="/worship" className="rounded-md border px-4 py-2 hover:bg-muted">
                    {content.worshipSection.viewAllServices}
                </a>
            </div>
        </Section>
    );
}
