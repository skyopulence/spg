import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onPartnerClick: () => void;
}

const NAV_LINKS = [
  { label: 'Pillars', href: '#pillars' },
  { label: 'Ecosystem', href: '#ecosystem' },
  { label: 'Marketplace', href: '#marketplace' },
  { label: 'Co-Pilot', href: '#copilot' },
  { label: 'Roadmap', href: '#roadmap' },
];

export function Header({ onPartnerClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#F6F7F5]/95 backdrop-blur-md border-b border-[rgba(17,21,24,0.1)] text-[#111518]'
          : 'bg-gradient-to-b from-[#0B1915]/75 via-[#0B1915]/40 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-6 md:px-10 h-16 md:h-[72px] flex items-center justify-between gap-8">
        <a
          href="#top"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
          aria-label="SKY PROSPERITY GROUP home"
        >
          <BrandLogo variant={scrolled || mobileOpen ? 'dark' : 'light'} size="sm" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8 text-[13px] font-medium tracking-[0.01em]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap shrink-0 py-1 border-b border-transparent transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                scrolled
                  ? 'text-[#394249] hover:text-[#0E3B2E] hover:border-[#0E3B2E]'
                  : 'text-white/90 hover:text-white hover:border-white/70'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onPartnerClick}
            className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-[13px] font-medium tracking-[0.01em] rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
              scrolled
                ? 'bg-[#0E3B2E] text-white hover:bg-[#144D3D] focus-visible:outline-[#0E3B2E]'
                : 'bg-white text-[#111518] hover:bg-[#EEF0EC] focus-visible:outline-white'
            }`}
          >
            Partner With Us
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm cursor-pointer transition-colors ${
              scrolled || mobileOpen
                ? 'text-[#111518] hover:bg-[#EEF0EC]'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F6F7F5] border-t border-[rgba(17,21,24,0.08)] px-6 py-5 flex flex-col gap-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-[15px] font-medium text-[#111518] border-b border-[rgba(17,21,24,0.07)] last:border-b-0"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onPartnerClick();
            }}
            className="mt-4 w-full py-3 px-5 bg-[#0E3B2E] text-white text-sm font-medium rounded-sm hover:bg-[#144D3D] transition-colors cursor-pointer"
          >
            Partner With Us
          </button>
        </nav>
      )}
    </header>
  );
}
