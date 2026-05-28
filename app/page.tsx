import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MontessoriPrograms from "@/components/MontessoriPrograms";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import LocationHours from "@/components/LocationHours";
import InstagramSection from "@/components/InstagramSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <MontessoriPrograms />
      <WhyChooseUs />
      <Gallery />
      <LocationHours />
      <InstagramSection />
      <Footer />
    </main>
  );
}
