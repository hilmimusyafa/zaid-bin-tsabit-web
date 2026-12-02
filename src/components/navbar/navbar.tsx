import Link from '../link/link';
import { useLocation } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { Button, ButtonLink } from '../button/button';

interface NavbarProps {
  linkPendaftaran?: string;
}

interface SubNavItem {
  label: string;
  href: string;
}

interface NavItem {
  href: string;
  label: string;
  subItems?: SubNavItem[];
}

// Jika link belum diisi (kosong atau '#'), arahkan ke halaman "Coming Soon"
// agar pengunjung tidak kearah '#' yang tidak ada.
function resolveLink(itemName: string, link?: string): string {
    if (!link || link === '#') return `/coming-soon/${itemName}`;
    return link;
}

export function Navbar({ linkPendaftaran = '#' }: NavbarProps) {
  const { pathname } = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  const [activeDesktopDropdown, setActiveDesktopDropdown] = useState<string | null>(null);
  const [expandedMobileAccordion, setExpandedMobileAccordion] = useState<Record<string, boolean>>({});

  const navRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    setIsMenuOpen(false);
    setActiveDesktopDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDesktopDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks: NavItem[] = [
    { href: '/', label: 'Beranda' },
    {
      href: '/tentang-kami',
      label: 'Tentang Kami',
      subItems: [
        { label: 'Deskripsi & Sejarah', href: '/tentang-kami/yayasan' },
        { label: 'Visi, Misi & Core Values', href: '/tentang-kami/visi-misi' },
        { label: 'Alumni & Sebaran', href: '/tentang-kami/alumni-sebaran' },
        { label: 'Success Story', href: '/tentang-kami/success-story' },
        { label: 'Guru & Staff', href: '/tentang-kami/tenaga-pengajar' },
        { label: 'Testimoni', href: '/tentang-kami/testimoni' },
      ],
    },
    {
      href: '/program',
      label: 'Program',
      subItems: [
        { label: 'Kelompok Bermain (KOBER)', href: '/program/kober' },
        { label: 'Taman Kanak-Kanak (TK)', href: '/program/tkit' },
      ],
    },
    {
      href: '/jelajahi-kami',
      label: 'Jelajahi Kami',
      subItems: [
        { label: 'Kurikulum', href: '/jelajahi-kami/kurikulum' },
        { label: 'Jadwal', href: '/jelajahi-kami/jadwal' },
        { label: 'Ekstrakurikuler', href: '/jelajahi-kami/ekstrakurikuler' },
        { label: 'Fasilitas', href: '/jelajahi-kami/fasilitas' },
      ],
    },
    {
      href: '/kabar',
      label: 'Berita & Galeri',
      subItems: [
        { label: 'Berita', href: '/kabar/berita' },
        { label: 'Galeri', href: '/kabar/galeri' },
      ],
    },
  ];

  const isActiveLink = (href: string) => {
    if (href === '/') {
      return pathname === href;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const toggleMobileAccordion = (href: string) => {
    setExpandedMobileAccordion((prev) => ({
      ...prev,
      [href]: !prev[href],
    }));
  };

  useEffect(() => {
    navLinks.forEach((link) => {
      if (link.subItems && isActiveLink(link.href)) {
        setExpandedMobileAccordion((prev) => ({
          ...prev,
          [link.href]: true,
        }));
      }
    });
  }, [pathname]);

  return (
    <header
      ref={navRef}
      className={`w-full flex flex-col font-sans fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
    >
      {/* Top Bar */}
      <div className="bg-[var(--foreground)] text-white">
        <div className="site-container flex items-center justify-between gap-3 overflow-hidden whitespace-nowrap py-2 text-[11px] tracking-wide sm:text-xs lg:text-[13px]">
          <a
            href="https://maps.app.goo.gl/qEAGqNmZBoMg4pDR9"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-w-0 items-center gap-1.5 overflow-hidden md:gap-2 hover:opacity-80 transition-opacity"
          >
            <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-[var(--accent)] shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
            </svg>
            <span className="hidden font-semibold md:inline truncate hover:underline">
              Komplek Griya Bandung Asri (GBA) 2 Blok D-3 No. 14, Jl. Tirtawangi Raya
            </span>
            <span className="md:hidden font-semibold truncate hover:underline">
              Bandung
            </span>
          </a>
          <a
            href="https://wa.me/6285183355956"
            target="_blank"
            rel="noopener noreferrer"
            className="flex shrink-0 items-center gap-1.5 font-semibold md:gap-2 hover:opacity-80 transition-opacity"
          >
            <svg className="w-3.5 h-3.5 md:w-4 md:h-4 text-[var(--accent)]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1 h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            <span className="hover:underline">0851-8335-5956</span>
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <div className="relative bg-[var(--background)] shadow-sm backdrop-blur">
        <div className="site-container flex items-center justify-between gap-4 py-4">
          {/* Brand */}
          <div className="flex min-w-0 items-center text-[var(--foreground)] shrink">
            <Link href="/">
              <img
                src="/logo/logo-blue.png"
                alt="Logo"
                className="object-contain h-10 sm:h-11 lg:h-12 w-auto max-w-[210px] sm:max-w-[240px] md:max-w-[260px] xl:max-w-[300px]"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center justify-center flex-1 gap-4 lg:gap-6 xl:gap-8 text-[var(--foreground)] font-bold text-[13px] xl:text-[15px]">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href);
              const hasSubItems = link.subItems && link.subItems.length > 0;
              const isDropdownOpen = activeDesktopDropdown === link.href;

              return (
                <div
                  key={link.href}
                  className="relative group py-6 -my-6 flex items-center"
                  onMouseEnter={() => hasSubItems && setActiveDesktopDropdown(link.href)}
                  onMouseLeave={() => setActiveDesktopDropdown(null)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={link.href}
                      className={`relative whitespace-nowrap transition-colors py-1 ${isActive ? 'text-[var(--foreground)]' : 'hover:text-blue-800 hover:opacity-80'
                        }`}
                    >
                      {link.label}
                      {isActive && (
                        <div className="absolute left-0 -bottom-[19px] w-full h-[4px] bg-[var(--accent)] rounded-full"></div>
                      )}
                    </Link>

                    {hasSubItems && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveDesktopDropdown(isDropdownOpen ? null : link.href);
                        }}
                        className="p-1 text-current opacity-70 hover:opacity-100 transition-transform duration-200"
                        aria-expanded={isDropdownOpen}
                        aria-label={`Submenu ${link.label}`}
                      >
                        <svg
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''
                            }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    )}
                  </div>

                  {/* Dropdown Menu */}
                  {hasSubItems && isDropdownOpen && (
                    <div className="absolute top-[100%] left-1/2 -translate-x-1/2 pt-2 z-50 w-64 animate-in fade-in slide-in-from-top-2 duration-150">
                      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-2 text-slate-800 flex flex-col gap-0.5">
                        {link.subItems!.map((subItem) => {
                          const isSubActive =
                            pathname === subItem.href || pathname.startsWith(`${subItem.href}/`);
                          return (
                            <Link
                              key={subItem.href}
                              href={subItem.href}
                              onClick={() => setActiveDesktopDropdown(null)}
                              className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs xl:text-sm font-semibold transition-all ${isSubActive
                                  ? 'bg-[var(--foreground)] text-white shadow-xs'
                                  : 'text-slate-700 hover:bg-slate-100 hover:text-[var(--foreground)]'
                                }`}
                            >
                              <span>{subItem.label}</span>
                              {isSubActive && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0 ml-2" />
                              )}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop CTA & Mobile Toggle */}
          <div className="flex items-center shrink-0">
            <div className="hidden lg:block">
              <ButtonLink
                href={resolveLink('Pendaftaran', linkPendaftaran)}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                className="whitespace-nowrap xl:px-8 xl:text-[15px]"
              >
                Daftar Sekarang
              </ButtonLink>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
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
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute left-0 top-[100%] flex w-full flex-col bg-white pb-5 shadow-lg lg:hidden max-h-[calc(100vh-120px)] overflow-y-auto">
          <nav className="site-container flex flex-col divide-y divide-slate-100 pt-2 text-base font-bold text-[var(--foreground)]">
            {navLinks.map((link) => {
              const isActive = isActiveLink(link.href);
              const hasSubItems = link.subItems && link.subItems.length > 0;
              const isAccordionExpanded = !!expandedMobileAccordion[link.href];

              return (
                <div key={link.href} className="flex flex-col py-1">
                  <div className="flex items-center justify-between">
                    <Link
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex-1 py-3 transition-colors ${isActive ? 'text-[var(--foreground)] font-extrabold' : 'text-slate-700 hover:text-[var(--foreground)]'
                        }`}
                    >
                      {link.label}
                    </Link>

                    {hasSubItems && (
                      <button
                        type="button"
                        onClick={() => toggleMobileAccordion(link.href)}
                        className="p-3 text-slate-500 hover:text-[var(--foreground)] focus:outline-none"
                        aria-label={`Toggle ${link.label} submenu`}
                        aria-expanded={isAccordionExpanded}
                      >
                        <svg
                          className={`w-5 h-5 transition-transform duration-200 ${isAccordionExpanded ? 'rotate-180 text-[var(--foreground)]' : ''
                            }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                    )}
                  </div>

                  {/* Accordion Submenu */}
                  {hasSubItems && isAccordionExpanded && (
                    <div className="flex flex-col pl-3 my-1 space-y-1 border-l-2 border-[var(--accent)] ml-2 bg-slate-50/70 rounded-r-xl p-2">
                      {link.subItems!.map((subItem) => {
                        const isSubActive =
                          pathname === subItem.href || pathname.startsWith(`${subItem.href}/`);
                        return (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            onClick={() => setIsMenuOpen(false)}
                            className={`flex items-center justify-between px-3 py-2 text-sm font-semibold rounded-lg transition-colors ${isSubActive
                                ? 'bg-white text-[var(--foreground)] shadow-xs'
                                : 'text-slate-600 hover:text-[var(--foreground)] hover:bg-white/60'
                              }`}
                          >
                            <span>{subItem.label}</span>
                            {isSubActive && (
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4">
              <ButtonLink
                href={resolveLink('Pendaftaran', linkPendaftaran)}
                target="_blank"
                rel="noopener noreferrer"
                fullWidth
                size="lg"
                onClick={() => setIsMenuOpen(false)}
              >
                Daftar Sekarang
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

