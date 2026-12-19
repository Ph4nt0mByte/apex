import AboutSection from '../components/AboutSection';
import CapabilitiesSection from '../components/CapabilitiesSection';
import ContactSection from '../components/ContactSection';
import Header from '../components/Header';
import Hero from '../components/Hero';
import PortfolioSection from '../components/PortfolioSection';
import ServicesSection from '../components/ServicesSection';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0F17] text-white">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <CapabilitiesSection />
        <ContactSection />
      </main>
      <footer className="border-t border-white/10 bg-[#0B0F17] py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Apex. Bishoftu &amp; Addis Ababa, Ethiopia.
      </footer>
    </div>
  );
}
