import Locations from "@/components/Locations";

export const metadata = {
    title: "Locations • ZDMF Church",
    description: "Find ZDMF Church locations and service times",
};

export default function Page() {
    return (
        <section className="py-16">
            <Locations />
        </section>
    );
}
