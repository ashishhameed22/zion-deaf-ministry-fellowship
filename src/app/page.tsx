import Hero from "@/components/Hero";
import About from "@/components/About";
import Locations from "@/components/Locations";
import Gallery from "@/components/Gallery";
import Videos from "@/components/Videos";
import Give from "@/components/Give";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <div className="bg-background text-foreground">
      <Hero />
      <section id="about" className="py-20">
        <About />
      </section>
      <section id="locations" className="py-20 bg-muted">
        <Locations />
      </section>
      <section id="gallery" className="py-20 bg-muted">
        <Gallery />
      </section>
      <section id="videos" className="py-20">
        <Videos />
      </section>
      <section id="give" className="py-20 bg-muted">
        <Give />
      </section>
      <section id="contact" className="py-20">
        <ContactForm />
      </section>
    </div>
  );
}
