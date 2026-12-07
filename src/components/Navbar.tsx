import React, { useEffect, useState } from 'react';
import { ArrowUp, FileDown, Globe, Menu, X } from 'lucide-react';
import { IDENTITY, ORBIT_DESTINATIONS } from '../data/portfolioData';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [showReturnEarth, setShowReturnEarth] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      setShowReturnEarth(y > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#4B8DFF]/15 bg-[#02050C]/80 backdrop-blur-md'
            : 'bg-gradient-to-b from-[#02050C]/85 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a
            href="#hero"
            className="focus-ring group flex items-center gap-3"
            aria-label="THE IDEA ENGINE — Return to Earth"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-[#65DDF5]/45 bg-[#07152B]/80 shadow-[0_0_16px_rgba(75,141,255,0.28)]">
              <Globe className="h-4 w-4 text-[#65DDF5] transition-transform duration-500 group-hover:rotate-45" />
            </span>
            <div className="leading-none">
              <span className="block font-interface text-xs font-semibold tracking-[0.22em] text-[#EAF5FF]">
                {IDENTITY.brand}
              </span>
              <span className="mt-0.5 block font-interface text-[10px] tracking-[0.16em] text-[#65DDF5]/80">
                {IDENTITY.name}
              </span>
            </div>
          </a>

          <nav aria-label="Primary cosmic navigation" className="hidden items-center gap-6 lg:flex">
            {ORBIT_DESTINATIONS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="focus-ring group flex items-center gap-1.5 font-interface text-xs tracking-[0.14em] text-[#EAF5FF]/75 transition-colors hover:text-[#EAF5FF]"
              >
                <span className="text-[10px] text-[#65DDF5]/80 transition-colors group-hover:text-[#65DDF5]">
                  {item.code}
                </span>
                <span>{item.label}</span>
              </a>
            ))}
            <a
              href="#contact"
              className="focus-ring font-interface text-xs tracking-[0.14em] text-[#EAF5FF]/75 transition-colors hover:text-[#65DDF5]"
            >
              CONTACT
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              onClick={onOpenResume}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#4B8DFF]/60 bg-[#07152B]/80 px-4 py-1.5 font-interface text-xs font-medium tracking-[0.14em] text-[#EAF5FF] transition-all hover:border-[#65DDF5] hover:shadow-[0_0_20px_rgba(75,141,255,0.35)]"
            >
              <FileDown className="h-3.5 w-3.5 text-[#65DDF5]" />
              RESUME
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#4B8DFF]/30 bg-[#07152B]/80 text-[#EAF5FF] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#4B8DFF]/20 bg-[#02050C]/95 px-6 py-6 backdrop-blur-xl lg:hidden">
            <nav aria-label="Mobile cosmic navigation" className="flex flex-col gap-3">
              {ORBIT_DESTINATIONS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="focus-ring flex items-center justify-between border-b border-[#4B8DFF]/15 py-2.5 font-interface text-sm tracking-[0.16em] text-[#EAF5FF]"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-[#65DDF5]">{item.code}</span>
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="focus-ring flex items-center justify-between border-b border-[#4B8DFF]/15 py-2.5 font-interface text-sm tracking-[0.16em] text-[#EAF5FF]"
              >
                <span>CONTACT</span>
                <span className="text-xs text-[#65DDF5]">06</span>
              </a>
            </nav>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
              className="focus-ring mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4B8DFF] bg-[#4B8DFF]/20 px-4 py-2.5 font-interface text-xs tracking-[0.16em] text-[#EAF5FF]"
            >
              <FileDown className="h-4 w-4 text-[#65DDF5]" />
              VIEW / DOWNLOAD RESUME
            </button>
          </div>
        )}
      </header>

      {/* Persistent Return to Earth pill when exploring lower orbits */}
      {showReturnEarth && (
        <a
          href="#hero"
          aria-label="Return to Earth"
          className="focus-ring fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-[#65DDF5]/45 bg-[#07152B]/90 px-4 py-2.5 font-interface text-xs font-medium tracking-[0.14em] text-[#EAF5FF] shadow-[0_0_24px_rgba(75,141,255,0.3)] backdrop-blur-md transition-all hover:scale-105 hover:border-[#65DDF5]"
        >
          <Globe className="h-3.5 w-3.5 text-[#65DDF5]" />
          <span>RETURN TO EARTH</span>
          <ArrowUp className="h-3.5 w-3.5 text-[#4B8DFF]" />
        </a>
      )}
    </>
  );
};
