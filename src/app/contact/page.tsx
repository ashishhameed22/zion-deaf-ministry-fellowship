import ContactForm from "@/components/ContactForm";

export const metadata = {
    title: "Contact • ZDMF Church",
    description: "Get in touch with ZDMF Church",
};

export default function Page() {
    return (
        <section className="py-16">
            <ContactForm />
        </section>
    );
}
