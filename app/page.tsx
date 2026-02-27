import BackgroundEffects from "@/components/BackgroundEffects";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import IctpImage from "@/components/IctpImage";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Projects from "@/components/Projects";
import Testimonial from "@/components/Testimonial";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1823c40b] text-white-500/80 relative overflow-hidden">
      <BackgroundEffects />
      <Header activePage="home" />
      <Hero />
      <WhoWeAre />
      <IctpImage />
      <Services />
      <WhyChooseUs />
      <Projects />
      <Testimonial />
      <CTA />
      <Footer />
    </div>
  );
}
