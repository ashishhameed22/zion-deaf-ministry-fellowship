import About from "@/components/About";

export const metadata = {
    title: "About • ZDMF Church",
    description: "About ZDMF (Zion Deaf Ministry Fellowship) Church",
};

export default function Page() {
    return (
        <section className="py-16">
            <About />
        </section>
    );
}
