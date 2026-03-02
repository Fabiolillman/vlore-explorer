import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Tours from "@/components/Tours";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navigation />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Tours />
        <About />
        <WhyChooseUs />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>

      <Footer />

      {/* Floating WhatsApp button — always visible */}
      <WhatsAppFloat />
    </>
  );
}
