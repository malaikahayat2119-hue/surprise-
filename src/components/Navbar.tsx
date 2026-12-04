import React, { useState } from 'react';
import { Menu, Pause, Play, X } from 'lucide-react';

interface NavbarProps {
  siteTitle: string;
  isPlaying: boolean;
  onToggleMusic: () => void;
}

const NAV_LINKS = [
  { href: '#messages', label: 'Messages' },
  { href: '#memories', label: 'Memories' },
  { href: '#scrapbook', label: 'Scrapbook' },
  { href: '#surprise-letter', label: 'Letter' },
];

export const Navbar: React.FC<NavbarProps> = ({
  siteTitle,
  isPlaying,
  onToggleMusic,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#F3D4DF]/80 bg-[#FFFDFD]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#welcome"
          className="font-editorial truncate text-xl font-semibold tracking-tight text-[#3B1522] transition-colors hover:text-[#C83E67] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          {siteTitle}
        </a>

        {/* Zone 2: Single-line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#7C4D5E] md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 transition-colors duration-200 hover:text-[#3B1522] whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C83E67] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (Music Play/Pause) + Mobile Drawer Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={isPlaying}
            aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C83E67] ${
              isPlaying
                ? 'bg-[#C83E67] text-white shadow-sm hover:bg-[#AD2D53]'
                : 'border border-[#F3D4DF] bg-[#FDF2F5] text-[#3B1522] hover:border-[#E7B5C8] hover:bg-[#FCE7EE]'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Pause Music</span>
                <span className="ml-0.5 flex h-3 items-end gap-0.5" aria-hidden="true">
                  <span className="animate-eq-1 h-full w-0.5 rounded-full bg-white" />
                  <span className="animate-eq-2 h-full w-0.5 rounded-full bg-white" />
                  <span className="animate-eq-3 h-full w-0.5 rounded-full bg-white" />
                </span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>Play Music</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-[#F3D4DF] bg-white text-[#3B1522] transition-colors hover:bg-[#FDF2F5] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#F3D4DF]/70 bg-[#FFFDFD] px-4 py-3 md:hidden"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center px-3 text-sm font-medium text-[#3B1522] transition-colors hover:text-[#C83E67] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
