import BackgroundEffects from "@/components/BackgroundEffects";
import Header from "@/components/Header";
import ContactForm from "@/components/ContactForm";
import GetInTouch from "@/components/GetInTouch";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white relative overflow-hidden">
      <BackgroundEffects />
      <Header activePage="contact" />
      
      <main className="relative z-10 py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Page Heading */}
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">Contact Us</h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Let&apos;s work together! Fill out the form below or reach out to us directly to discuss your project and how we can help.
            </p>
          </div>

          {/* Contact Form and Get In Touch Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Contact Form - Larger panel */}
            <div className="lg:col-span-1">
              <ContactForm />
            </div>

            {/* Get In Touch - Smaller panel */}
            <div className="lg:col-span-1">
              <GetInTouch />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
