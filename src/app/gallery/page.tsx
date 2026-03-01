import Gallery from "@/components/Gallery";

export const metadata = {
    title: "Gallery • ZDMF Church",
    description: "Photos from ZDMF Church gatherings",
};

export default function Page() {
    return (
        <section className="py-16">
            <Gallery />
        </section>
    );
}
