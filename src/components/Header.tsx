import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateActiveSection = () => {
      setScrolled(window.scrollY > 24);

      const triggerY = 140;
      let current = '';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > triggerY) {
          current = item.id;
          break;
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b text-white backdrop-blur-md transition-all duration-300 ${
        scrolled
          ? 'border-white/15 bg-[#0B0F17]/90 shadow-lg shadow-black/30'
          : 'border-white/10 bg-[#0B0F17]/75'
      }`}
    >
      <div
        className={`mx-auto flex max-w-[1440px] items-center justify-between px-4 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? 'h-14' : 'h-16'
        }`}
      >
        {/* Left: Logo + Navigation */}
        <div className="flex items-center gap-8">
          <a
            href="/"
            className="flex items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="apexLogoGrad" x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
              </defs>
              <path
                d="M12 2.5L2.5 20.5H7.2L12 11.2L16.8 20.5H21.5L12 2.5Z"
                fill="url(#apexLogoGrad)"
              />
              <path
                d="M8.8 16.5H15.2L12 10.5L8.8 16.5Z"
                fill="#0B0F17"
              />
            </svg>
            <span className="text-[17px] font-semibold tracking-tight">Apex</span>
          </a>

          <nav className="hidden items-center gap-2 lg:flex" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-[14px] transition-all duration-200 ${
                    isActive
                      ? 'bg-cyan-500/15 font-medium text-cyan-400 ring-1 ring-cyan-400/30'
                      : 'font-normal text-[#D4D4D4] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#portfolio"
            className="inline-flex items-center justify-center rounded-full border border-white/25 bg-transparent px-4 py-1.5 text-[14px] font-medium text-white transition-colors hover:border-white/50 hover:bg-white/5"
          >
            Live Systems
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#F4F2ED] px-4 py-1.5 text-[14px] font-medium text-[#0B0F17] transition-colors hover:bg-white"
          >
            Start a Project
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-[#D4D4D4] hover:bg-white/10 hover:text-white lg:hidden"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0B0F17]/95 px-4 py-4 backdrop-blur-md lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`rounded-lg px-3 py-2 text-[15px] transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 font-medium text-cyan-400 ring-1 ring-cyan-400/30'
                      : 'text-[#D4D4D4] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-white/10 pt-4">
            <a
              href="#portfolio"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-full border border-white/25 px-4 py-2 text-[14px] font-medium text-white hover:bg-white/5"
            >
              Live Systems
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-[#F4F2ED] px-4 py-2 text-[14px] font-medium text-[#0B0F17] hover:bg-white"
            >
              Start a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
