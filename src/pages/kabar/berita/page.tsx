import { useEffect, useState } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import { getBeritaPublished } from "../../../lib/api";
import { ButtonLink } from "../../../components/button/button";
import type { BeritaItem } from "../../../types/berita.type";

function BeritaCard({ berita }: Readonly<{ berita: BeritaItem }>) {
    const formattedDate = berita.published_at
        ? new Date(berita.published_at).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
          })
        : null;

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
            {/* Thumbnail 16:9 */}
            <div className="relative aspect-video w-full overflow-hidden bg-[var(--foreground)]/10">
                {berita.cover_image_link ? (
                    <img
                        src={berita.cover_image_link}
                        alt={berita.judul}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--foreground)]/5 to-slate-200">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-12 w-12 text-slate-300"
                        >
                            <path
                                fillRule="evenodd"
                                d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-6">
                {formattedDate && (
                    <p className="mb-3 flex items-center gap-2 text-sm text-slate-500">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                            className="h-4 w-4"
                        >
                            <path
                                fillRule="evenodd"
                                d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2z"
                                clipRule="evenodd"
                            />
                        </svg>
                        {formattedDate}
                    </p>
                )}

                <h2 className="line-clamp-2 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#0c2b5e]">
                    {berita.judul}
                </h2>

                <div className="mt-auto pt-6">
                    <ButtonLink
                        href={`/kabar/berita/${berita.slug}`}
                        variant="secondary"
                        size="sm"
                    >
                        Baca Selengkapnya
                    </ButtonLink>
                </div>
            </div>
        </article>
    );
}

function BeritaCards({ beritas }: Readonly<{ beritas: BeritaItem[] }>) {
    return (
        <div className="grid w-full grid-cols-1 gap-7 sm:grid-cols-2 xl:grid-cols-3">
            {beritas.map((berita) => (
                <BeritaCard key={berita.id} berita={berita} />
            ))}
        </div>
    );
}

// Sebelumnya server component (force-dynamic); kini memuat berita via API.
export default function BeritaPage() {
    const [beritas, setBeritas] = useState<BeritaItem[] | null>(null);

    useEffect(() => {
        let isMounted = true;

        getBeritaPublished(15).then((data) => {
            if (isMounted) setBeritas(data);
        });

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section className="internal-page w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Berita & Galeri" image="/modules/raw/trophy.webp" />

            <SubNavbar section="kabar" ariaLabel="Navigasi Kabar" />

            <PageSection
                id="berita"
                className="internal-content-section bg-[var(--background)]"
                spacing="editorial"
            >
                <div className="mb-12">
                    <SectionTitle>Berita</SectionTitle>
                </div>

                {beritas === null ? (
                    <div className="rounded-lg bg-white p-8 text-center outline outline-1 outline-gray-300">
                        <p className="text-sm text-slate-500">Memuat berita...</p>
                    </div>
                ) : beritas.length === 0 ? (
                    <div className="py-20 text-center">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mx-auto h-16 w-16 text-slate-200">
                            <path fillRule="evenodd" d="M4.125 3C3.089 3 2.25 3.84 2.25 4.875V18a3 3 0 003 3h15a3 3 0 01-3-3V4.875C17.25 3.839 16.41 3 15.375 3H4.125zM12 9.75a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5H12zm-.75-2.25a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5H12a.75.75 0 01-.75-.75zM6 12.75a.75.75 0 000 1.5h7.5a.75.75 0 000-1.5H6zm-.75 3.75a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5H6a.75.75 0 01-.75-.75zM6 6.75a.75.75 0 00-.75.75v3c0 .414.336.75.75.75h3a.75.75 0 00.75-.75v-3A.75.75 0 009 6.75H6z" clipRule="evenodd" />
                            <path d="M18.75 6.75h1.875c.621 0 1.125.504 1.125 1.125V18a1.5 1.5 0 01-3 0V6.75z" />
                        </svg>
                        <p className="mt-4 text-slate-400 font-medium">Belum ada berita yang dipublikasikan.</p>
                    </div>
                ) : (
                    <BeritaCards beritas={beritas} />
                )}
            </PageSection>
        </section>
    );
}
