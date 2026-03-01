"use client";
import Section from "./Section";
import { useState } from "react";
import { useLanguage } from "./providers/LanguageProvider";

export default function ContactForm() {
    const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
    const { content } = useLanguage();

    function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const name = String(data.get("name") || "").trim();
        const email = String(data.get("email") || "").trim();
        const message = String(data.get("message") || "").trim();

        if (!name || !email || !message || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
            setStatus("error");
            return;
        }

        setStatus("success");
        // No backend: provide a mailto as convenience
        const subject = encodeURIComponent(`${content.contactSection.emailSubjectPrefix} ${name}`);
        const body = encodeURIComponent(message + "\n\n" + content.contactSection.fromLabel + ": " + name + " (" + email + ")");
        window.location.href = `mailto:contact@zdmf.example?subject=${subject}&body=${body}`;
        e.currentTarget.reset();
    }

    return (
        <Section title={content.contactSection.title} description={content.contactSection.description}>
            <form onSubmit={onSubmit} className="mx-auto grid w-full max-w-xl gap-4">
                <div>
                    <label className="mb-1 block text-sm font-medium" htmlFor="name">{content.contactSection.name}</label>
                    <input
                        id="name"
                        name="name"
                        className="w-full rounded-md border px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                        placeholder={content.contactSection.namePlaceholder}
                        required
                    />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-medium" htmlFor="email">{content.contactSection.email}</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        className="w-full rounded-md border px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                        placeholder={content.contactSection.emailPlaceholder}
                        required
                    />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-medium" htmlFor="message">{content.contactSection.message}</label>
                    <textarea
                        id="message"
                        name="message"
                        rows={5}
                        className="w-full rounded-md border px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-indigo-600"
                        placeholder={content.contactSection.messagePlaceholder}
                        required
                    />
                </div>
                <button type="submit" className="rounded-md bg-indigo-600 px-5 py-2.5 text-white hover:bg-indigo-700">
                    {content.contactSection.submit}
                </button>
                {status === "success" && (
                    <p className="text-sm text-emerald-600">{content.contactSection.success}</p>
                )}
                {status === "error" && (
                    <p className="text-sm text-red-600">{content.contactSection.error}</p>
                )}
                {content.contactSection.note && (
                    <p className="text-xs text-muted-foreground">
                        {content.contactSection.note}
                    </p>
                )}
            </form>
        </Section>
    );
}
