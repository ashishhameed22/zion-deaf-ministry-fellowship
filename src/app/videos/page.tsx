import Videos from "@/components/Videos";

export const metadata = {
    title: "Videos • ZDMF Church",
    description: "Worship and sermon videos from ZDMF Church",
};

export default function Page() {
    return (
        <section className="py-16">
            <Videos />
        </section>
    );
}
