"use client";

import { useState } from "react";
import Section from "./Section";
import Card from "./ui/Card";
import { useLanguage } from "./providers/LanguageProvider";

export default function About() {
    const { content } = useLanguage();
    const [expanded, setExpanded] = useState(false);
    const introParagraphs = content.church.aboutContent.slice(0, 2);
    const remainingParagraphs = content.church.aboutContent.slice(2);

    return (
        <Section title={content.nav.about} description={content.church.mission}>
            <div className="mx-auto max-w-4xl space-y-4 text-left">
                {introParagraphs.map((paragraph, index) => (
                    <p key={index} className="leading-7 text-muted-foreground">
                        {paragraph}
                    </p>
                ))}

                {remainingParagraphs.length > 0 && !expanded && (
                    <button
                        type="button"
                        className="cursor-pointer text-sm font-medium text-indigo-600 underline underline-offset-4 hover:text-indigo-700"
                        onClick={() => setExpanded(true)}
                    >
                        {content.church.aboutMore}
                    </button>
                )}

                {expanded && (
                    <>
                        {remainingParagraphs.map((paragraph, index) => (
                            <p key={`more-${index}`} className="leading-7 text-muted-foreground">
                                {paragraph}
                            </p>
                        ))}
                        <button
                            type="button"
                            className="cursor-pointer text-sm font-medium text-indigo-600 underline underline-offset-4 hover:text-indigo-700"
                            onClick={() => setExpanded(false)}
                        >
                            {content.church.aboutLess}
                        </button>
                    </>
                )}
            </div>

            <div className="mx-auto mt-10 max-w-5xl">
                <h3 className="text-center text-2xl font-semibold tracking-tight">{content.church.headPastorsTitle}</h3>
                <div className="mx-auto mt-5 grid max-w-2xl gap-5">
                    {content.church.headPastors.map((pastor) => (
                        <Card
                            key={pastor.name}
                            className="h-full"
                            title={pastor.name}
                            footer={`${pastor.role} • ${pastor.experience}`}
                        >
                            <p className="text-sm text-muted-foreground">{pastor.bio}</p>
                            <p className="mt-3 text-sm">
                                <span className="font-medium">{content.church.leadershipFocusLabel}:</span> {pastor.focus}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>

            <div className="mx-auto mt-12 max-w-6xl">
                <h3 className="text-center text-2xl font-semibold tracking-tight">{content.church.locationPastorsTitle}</h3>
                <div className="mt-5 grid justify-items-center gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {content.church.locationPastors.map((location) => (
                        <Card
                            key={location.locationId}
                            className="h-full w-full max-w-sm text-left"
                            title={<span className="block text-center">{location.locationName}</span>}
                            footer={location.city}
                        >
                            <ul className="space-y-2 text-sm">
                                {location.pastors.map((pastor) => (
                                    <li key={`${location.locationId}-${pastor.name}`}>
                                        <p className="font-medium">{pastor.name}</p>
                                        <p className="text-muted-foreground">
                                            {pastor.role} • {pastor.experience}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </Card>
                    ))}
                </div>
            </div>
        </Section>
    );
}
