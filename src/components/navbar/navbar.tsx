"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

interface NavbarProps {
  linkPendaftaran?: string;
}

export function Navbar({ linkPendaftaran = '#' }: NavbarProps) {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true); 
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { href: '/', label: 'Beranda' },
    { href: '/tentang-kami', label: 'Tentang Kami' },
    { href: '/program', label: 'Program' },
    { href: '/kabar', label: 'Berita & Galeri' },
  ];

  const isActiveLink = (href: string) => {
    if (href === '/') {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className={`w-full flex flex-col font-sans fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      {/* Top Bar */}
      <div className="bg-[var(--foreground)] text-white py-2 px-4 md:px-8 lg:px-12 xl:px-36 flex justify-between items-center text-[11px] sm:text-xs lg:text-[13px] tracking-wide gap-3 whitespace-nowrap overflow-hidden">
        <div className="flex min-w-0 items-center gap-1.5 md:gap-2 overflow-hidden">
          <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-[var(--accent)] shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          <span className="hidden font-semibold md:inline truncate">
            Griya bandung Asri 2 (GBA), Komplek Griya Bandung Asri 2 Blok D-3 No. 14, Jl. Tirtawangi Raya
          </span>
          <span className="md:hidden truncate">
            Bandung
          </span>
        </div>
        <div className="flex items-center gap-1.5 md:gap-2 shrink-0 font-semibold">
          <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-[var(--accent)]" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1 h-2C7.82 18 2 12.18 2 5V3z" />
          </svg>
          <span>0851-8335-5956</span>
        </div>
      </div>

      {/* Main Nav */}
      <div className="bg-[var(--background)] backdrop-blur shadow-sm flex items-center justify-between px-4 md:px-8 lg:px-12 xl:px-36 py-4 md:py-4 relative gap-4">
        {/* Brand */}
        <div className="flex min-w-0 items-center text-[var(--foreground)] shrink">
          <a href="/">
            <img 
              src="/logo/logo-blue.png" 
              alt="Logo" 
              className="object-contain h-10 sm:h-11 lg:h-12 w-auto max-w-[210px] sm:max-w-[240px] md:max-w-[260px] xl:max-w-[300px]" 
            />
          </a>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden lg:flex items-center justify-center flex-1 gap-4 lg:gap-6 xl:gap-10 text-[var(--foreground)] font-bold text-[13px] xl:text-[15px]">
          {navLinks.map((link) => {
            const isActive = isActiveLink(link.href);
            return (
              <Link 
                key={link.href} 
                href={link.href} 
                className={`relative pb-6 -mb-6 whitespace-nowrap transition-colors ${isActive ? 'text-[var(--foreground)]' : 'hover:text-blue-800 hover:opacity-80'}`}
              >
                {link.label}
                {isActive && <div className="absolute left-0 bottom-0 w-full h-[4px] bg-[var(--accent)]"></div>}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Mobile Toggle */}
        <div className="flex items-center shrink-0">
          <a href={linkPendaftaran} target="_blank" rel="noopener noreferrer" className="hidden lg:block bg-[var(--accent)] hover:bg-[#e6be20] text-[var(--foreground)] font-bold py-2.5 px-5 xl:px-8 rounded-full text-[13px] xl:text-[15px] transition-colors whitespace-nowrap">
            Daftar Sekarang
          </a>
          <button 
            className="lg:hidden text-[var(--foreground)] flex h-11 w-11 items-center justify-center hover:bg-gray-100 rounded-md transition-colors shrink-0"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={isMenuOpen}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t pb-5 px-4 shadow-lg absolute top-[100%] left-0 w-full flex flex-col">
          <nav className="flex flex-col gap-1 pt-3 text-[var(--foreground)] font-bold text-base">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href);
              return (
                <Link 
                  key={link.href} 
                  href={link.href} 
                  onClick={() => setIsMenuOpen(false)} 
                  className={`rounded-md px-1 py-3 transition-colors ${isActive ? 'text-[var(--accent)]' : 'hover:text-blue-600'}`}
                >
                  {link.label}
                </Link>
              );
            })}
            <a href={linkPendaftaran} target="_blank" rel="noopener noreferrer" className="bg-[var(--accent)] hover:bg-[#e6be20] text-[var(--foreground)] font-bold py-3 px-6 rounded-full text-base mt-3 w-full transition-colors text-center block">
              Daftar Sekarang
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
