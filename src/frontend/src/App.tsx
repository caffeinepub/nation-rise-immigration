import { Toaster } from "@/components/ui/sonner";
import AwardsSection from "./components/AwardsSection";
import ConsultationSection from "./components/ConsultationSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import FreeCallSection from "./components/FreeCallSection";
import HeroSection from "./components/HeroSection";
import Navbar from "./components/Navbar";
import ServicesSection from "./components/ServicesSection";
import TestimonialsSection from "./components/TestimonialsSection";
import WhyChooseUs from "./components/WhyChooseUs";

export default function App() {
  return (
    <div className="min-h-screen font-sans">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <WhyChooseUs />
        <ConsultationSection />
        <AwardsSection />
        <TestimonialsSection />
        <FreeCallSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
