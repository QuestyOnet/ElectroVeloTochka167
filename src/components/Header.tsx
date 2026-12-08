import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteConfig';

const NAV_LINKS = [
  { href: '#catalog', label: 'Каталог' },
  { href: '#tariffs', label: 'Тарифы' },
  { href: '#services', label: 'Ремонт и запчасти' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contacts', label: 'Контакты' },
] as const;

interface HeaderProps {
  onContactClick: () => void;
}

export function Header({ onContactClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handlePrimaryAction = () => {
    setMobileMenuOpen(false);
    onContactClick();
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B0D0E]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-base sm:text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] rounded"
        >
          {BUSINESS_INFO.brandName}
        </a>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-4 lg:gap-6 text-xs lg:text-sm font-medium text-zinc-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-[#0B0D0E] bg-[#A3E635] hover:bg-[#BEF264] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0D0E]"
          >
            Связаться
          </button>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/10 bg-[#14171A] text-zinc-200 hover:text-white hover:border-white/20 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3E635]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-white/10 bg-[#0B0D0E] px-4 py-5 space-y-4"
        >
          <nav aria-label="Мобильная навигация" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleMobileNavClick}
                className="py-3 px-3 rounded-lg text-base font-medium text-zinc-200 hover:text-white hover:bg-white/5 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-3">
            <a
              href={BUSINESS_INFO.phoneHref}
              className="py-2.5 px-3 text-center rounded-lg border border-white/15 text-sm font-medium text-white hover:bg-white/5 transition-colors tabular-nums"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="w-full py-3 px-4 rounded-lg bg-[#A3E635] hover:bg-[#BEF264] text-[#0B0D0E] text-sm font-semibold transition-colors cursor-pointer"
            >
              Оставить заявку
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
