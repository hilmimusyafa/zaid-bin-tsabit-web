"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";

export interface SubNavTab {
  label: string;
  href: string;
}

export type SubNavbarSection =
  | "tentang-kami"
  | "program"
  | "jelajahi-kami"
  | "kabar"
  | "admin";

const subNavbarTabs: Record<SubNavbarSection, SubNavTab[]> = {
  "tentang-kami": [
    { label: "Deskripsi & Sejarah", href: "/tentang-kami/yayasan" },
    { label: "Visi, Misi & Core Values", href: "/tentang-kami/visi-misi" },
    { label: "Alumni & Sebaran", href: "/tentang-kami/alumni-sebaran" },
    { label: "Success Story", href: "/tentang-kami/success-story" },
    { label: "Guru & Staff", href: "/tentang-kami/tenaga-pengajar" },
    { label: "Testimoni", href: "/tentang-kami/testimoni" },
  ],
  program: [
    { label: "Kelompok Bermain (KOBER)", href: "/program/kober" },
    { label: "Taman Kanak-Kanak (TK)", href: "/program/tkit" },
  ],
  "jelajahi-kami": [
    { label: "Kurikulum", href: "/jelajahi-kami/kurikulum" },
    { label: "Jadwal", href: "/jelajahi-kami/jadwal" },
    { label: "Ekstrakurikuler", href: "/jelajahi-kami/ekstrakurikuler" },
    { label: "Fasilitas", href: "/jelajahi-kami/fasilitas" }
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
  if (pathname.startsWith("/jelajahi-kami")) return "jelajahi-kami";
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
      className="relative bg-[var(--foreground)]"
    >
      <div className="site-container lg:hidden">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="flex w-full items-center justify-between py-6 text-white"
        >
          <span className="text-sm font-bold">
            {activeTab?.label ?? "Pilih Halaman"}
          </span>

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
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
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
                  className={`site-container flex items-center border-l-[3px] py-5 text-sm font-bold text-white transition-opacity hover:opacity-80 ${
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

      <div className="site-container hidden lg:block">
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
