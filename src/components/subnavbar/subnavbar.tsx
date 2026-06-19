"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

export interface SubNavTab {
  label: string;
  href: string;
}

export type SubNavbarSection = "tentang-kami" | "program" | "kabar" | "admin";

const subNavbarTabs: Record<SubNavbarSection, SubNavTab[]> = {
  "tentang-kami": [
    { label: "Yayasan", href: "/tentang-kami/yayasan" },
    { label: "Visi & Misi", href: "/tentang-kami/visi-misi" },
    { label: "Tenaga Pengajar", href: "/tentang-kami/tenaga-pengajar" },
    { label: "Fasilitas", href: "/tentang-kami/fasilitas" },
    { label: "Kehidupan Islami", href: "/tentang-kami/kehidupan-islami" },
    { label: "Kehidupan Sekolah", href: "/tentang-kami/kehidupan-sekolah" },
    { label: "Testimoni", href: "/tentang-kami/testimoni" },
  ],
  program: [
    { label: "Kelompok Bermain", href: "/program/kober" },
    { label: "Taman Kanak-Kanak Islam Terpadu", href: "/program/tkit" },
  ],
  kabar: [
    { label: "Berita", href: "/kabar/berita" },
    { label: "Galeri", href: "/kabar/galeri" },
  ],
  admin: [
    { label: "Berita", href: "/admin/berita"},
    { label: "Galeri", href: "/admin/galeri" },
    { label: "Link", href: "/admin/link" },
    { label: "Akses Admin", href: "/admin/akses"}
  ],
};

interface SubNavbarProps {
  section?: SubNavbarSection;
  tabs?: SubNavTab[];
  ariaLabel?: string;
}

function getSectionFromPath(pathname: string): SubNavbarSection | undefined {
  if (pathname.startsWith("/tentang-kami")) return "tentang-kami";
  if (pathname.startsWith("/program")) return "program";
  if (pathname.startsWith("/kabar")) return "kabar";
  return undefined;
}

export default function SubNavbar({
  section,
  tabs,
  ariaLabel = "Sub Navigasi",
}: SubNavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeSection = section ?? getSectionFromPath(pathname);
  const visibleTabs = tabs ?? (activeSection ? subNavbarTabs[activeSection] : []);

  // Tutup dropdown saat berpindah halaman
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Tutup dropdown saat klik di luar komponen
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (visibleTabs.length === 0) return null;

  const activeTab = visibleTabs.find(
    (tab) => pathname === tab.href || pathname.startsWith(`${tab.href}/`)
  );

  return (
    <div
      ref={containerRef}
      aria-label={ariaLabel}
      style={{
        borderBottomLeftRadius: isOpen ? 0 : 30,
        borderBottomRightRadius: isOpen ? 0 : 30,
      }}
      className="relative bg-[var(--foreground)] rounded-t-lg"
    >
      {/* ── MOBILE: Hamburger dropdown (hanya tampil di bawah md) ── */}
      <div className="lg:hidden px-6 md:px-16 lg:px-24 xl:px-36">
        <button
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="flex w-full items-center justify-between py-6 text-white"
        >
          <span className="text-sm font-bold">
            {activeTab?.label ?? "Pilih Halaman"}
          </span>

          {/* Ikon hamburger ↔ X via SVG */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ width: '16px', height: '16px' }}
            className=" shrink-0 transition-transform duration-200"
            aria-hidden="true"
          >
            {isOpen ? (
              /* X ketika terbuka */
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              /* Hamburger (3 garis) ketika tertutup */
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>

        {/* Dropdown list */}
        {isOpen && (
          <div
            role="listbox"
            aria-label="Pilihan halaman"
            style={{
              borderBottomLeftRadius: "30px",
              borderBottomRightRadius: "30px",
              overflow: "hidden",
            }}
            className="absolute left-0 right-0 z-50 overflow-hidden rounded-b-[30px] bg-[var(--foreground)] shadow-2xl"
          >
            <div className="border-t border-white/10" />
            {visibleTabs.map((tab) => {
              const isActive =
                pathname === tab.href || pathname.startsWith(`${tab.href}/`);
              return (
                <Link
                  key={tab.label}
                  href={tab.href}
                  role="option"
                  aria-selected={isActive}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center border-l-[3px] py-6 px-6 md:px-16 lg:px-24 xl:px-36 text-sm font-bold text-white transition-opacity hover:opacity-80 ${
                    isActive
                      ? "border-[var(--accent)] bg-white/10"
                      : "border-transparent"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* ── DESKTOP: Tab horizontal — hidden di mobile, block di md+ ── */}
      <div className="hidden lg:block px-16 lg:px-24 xl:px-36">
        <div className="flex gap-8 overflow-x-auto md:gap-14">
          {visibleTabs.map((tab) => {
            const isActive =
              pathname === tab.href || pathname.startsWith(`${tab.href}/`);
            return (
              <Link
                key={tab.label}
                href={tab.href}
                className={`relative shrink-0 py-6 text-sm font-bold text-white transition-opacity hover:opacity-80 ${
                  isActive
                    ? "after:absolute after:bottom-0 after:left-0 after:h-1 after:w-full after:bg-[var(--accent)]"
                    : ""
                }`}
              >
                {tab.label}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}