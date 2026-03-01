"use client";
import Section from "./Section";
import { useLanguage } from "./providers/LanguageProvider";

export default function Give() {
    const { content } = useLanguage();

    return (
        <Section
            title={content.giveSection.title}
            description={content.giveSection.description}
        >
            <div className="mx-auto max-w-2xl text-center">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <a
                        href="https://paypal.me/yourchurch"
                        target="_blank"
                        rel="noopener"
                        className="rounded-md bg-emerald-600 px-5 py-3 text-white hover:bg-emerald-700"
                    >
                        {content.giveSection.donatePaypal}
                    </a>
                    <button
                        className="rounded-md border px-5 py-3 hover:bg-muted"
                        onClick={() => {
                            navigator.clipboard.writeText("UPI: zdmf@upi | Bank: 0000000000, IFSC: ABCD0123456");
                            alert(content.giveSection.copiedAlert);
                        }}
                    >
                        {content.giveSection.copyBankDetails}
                    </button>
                </div>
                {content.giveSection.note && (
                    <p className="mt-4 text-sm text-muted-foreground">
                        {content.giveSection.note}
                    </p>
                )}
            </div>
        </Section>
    );
}
