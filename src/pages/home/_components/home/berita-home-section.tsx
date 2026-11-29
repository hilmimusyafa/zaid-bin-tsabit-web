import { useEffect, useState } from "react";
import Link from "../../../../components/link/link";
import { getBeritaPublished } from "../../../../lib/api";
import { ButtonLink } from "../../../../components/button/button";
import type { BeritaItem } from "../../../../types/berita.type";

function getExcerpt(markdown: string) {
    return markdown
        .replace(/!\[[^\]]*]\([^)]*\)/g, "")
        .replace(/\[([^\]]+)]\([^)]*\)/g, "$1")
        .replace(/<[^>]*>/g, " ")
        .replace(/[#>*_`~|-]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function HomeBeritaCard({ berita }: Readonly<{ berita: BeritaItem }>) {
    const excerpt = getExcerpt(berita.markdown_content);
    const href = `/kabar/berita/${berita.slug}`;

    return (
        <article className="flex min-w-0 flex-col">
            <Link
                href={href}
                className="group relative block aspect-[1.94/1] overflow-hidden rounded-2xl bg-white/85"
                aria-label={`Baca berita: ${berita.judul}`}
            >
                {berita.cover_image_link ? (
                    <img
                        src={berita.cover_image_link}
                        alt=""
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-hover:opacity-30"
                    />
                ) : (
                    <div className="h-full w-full bg-white/35" />
                )}
            </Link>

            <h3 className="mt-12 line-clamp-2 text-2xl font-bold leading-tight text-white">
                <Link href={href} className="transition-colors hover:text-[var(--accent)]">
                    {berita.judul}
                </Link>
            </h3>

            {excerpt && (
                <p className="mt-5 line-clamp-3 text-base leading-6 text-white/95">
                    {excerpt}
                </p>
            )}

            <ButtonLink
                href={href}
                size="sm"
                className="mt-16 min-h-11 px-6"
            >
                Selengkapnya
            </ButtonLink>
        </article>
    );
}

// Sebelumnya async server component; kini memuat berita via API.
export default function BeritaHomeSection() {
    const [beritas, setBeritas] = useState<BeritaItem[]>([]);

    useEffect(() => {
        let isMounted = true;

        getBeritaPublished(2).then((data) => {
            if (isMounted) setBeritas(data);
        });

        return () => {
            isMounted = false;
        };
    }, []);

    return (
        <section className="relative isolate overflow-hidden bg-[var(--foreground)] text-white">
            <div className="site-container section-spacing">
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                <h2 className="text-3xl font-bold md:text-4xl">Berita</h2>
                <ButtonLink
                    href="/kabar/berita"
                    variant="outline-light"
                    size="md"
                    className="border-white"
                >
                    Berita Lainnya
                </ButtonLink>
            </div>

            {beritas.length === 0 ? (
                <div className="mt-16 rounded-2xl bg-white/10 py-24 text-center">
                    <p className="font-medium text-white/70">Belum ada berita yang dipublikasikan.</p>
                </div>
            ) : (
                <div className="mt-16 grid gap-12 md:grid-cols-2 md:gap-x-[4.5rem] md:gap-y-16">
                    {beritas.map((berita) => (
                        <HomeBeritaCard key={berita.id} berita={berita} />
                    ))}
                </div>
            )}
            </div>
        </section>
    );
}
