import Worship from "@/components/Worship";

export const metadata = {
    title: "Upcoming Worship • ZDMF Church",
    description: "Upcoming services and gatherings at ZDMF Church",
};

export default function Page() {
    return (
        <section className="py-16">
            <Worship />
        </section>
    );
}
