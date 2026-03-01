"use client";

import Section from "./Section";
import Card from "./ui/Card";
import { useLanguage } from "./providers/LanguageProvider";

export default function Locations() {
    const { content } = useLanguage();

    return (
        <Section title={content.locationsSection.title} description={content.locationsSection.description}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {content.locations.map((loc) => (
                    <Card key={loc.id} title={loc.name}>
                        <p className="text-sm text-muted-foreground">
                            {loc.address}, {loc.city}
                        </p>
                        <ul className="mt-3 text-sm">
                            {loc.serviceTimes.map((t) => (
                                <li key={t}>• {t}</li>
                            ))}
                        </ul>
                        <div className="mt-4">
                            <a
                                href={loc.mapUrl}
                                target="_blank"
                                rel="noopener"
                                className="inline-flex items-center rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
                            >
                                {content.locationsSection.viewOnMaps}
                            </a>
                        </div>
                    </Card>
                ))}
            </div>
        </Section>
    );
}
