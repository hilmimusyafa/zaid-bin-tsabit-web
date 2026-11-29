import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Link from "../../../../components/link/link";
import NotFoundPage from "../../../NotFoundPage";
import { getBeritaBySlug } from "../../../../lib/api";
import { markdownToHtml } from "../../../../lib/markdown";
import { useDocumentMeta } from "../../../../hooks/useDocumentMeta";
import { BERITA_NOT_FOUND_TITLE, SITE_TITLE } from "../../../../lib/metadata";
import type { BeritaItem } from "../../../../types/berita.type";

export default function BeritaDetailPage() {
    const { slug } = useParams<{ slug: string }>();
    // undefined = sedang dimuat, null = tidak ditemukan (notFound() sebelumnya)
    const [berita, setBerita] = useState<BeritaItem | null | undefined>(undefined);

    useEffect(() => {
        let isMounted = true;
        setBerita(undefined);
        getBeritaBySlug(slug ?? "").then((data) => {
            if (isMounted) setBerita(data);
        });
        return () => {
            isMounted = false;
        };
    }, [slug]);

    // Pengganti generateMetadata
    let meta: { title: string; description?: string } | undefined;
    if (berita) {
        meta = {
            title: `${berita.judul} | ${SITE_TITLE}`,
            description: berita.markdown_content
                .replace(/[#*_[\]()!`]/g, "")
                .slice(0, 160),
        };
    } else if (berita === null) {
        meta = { title: BERITA_NOT_FOUND_TITLE };
    }
    useDocumentMeta(meta);

    if (berita === undefined) {
        return (
            <section className="internal-page w-full overflow-hidden bg-[var(--background)] font-sans">
                <div className="site-container flex flex-1 items-center justify-center py-16">
                    <div className="w-full max-w-3xl rounded-lg bg-white p-8 text-center outline outline-1 outline-gray-300">
                        <p className="text-sm text-slate-500">Memuat berita...</p>
                    </div>
                </div>
            </section>
        );
    }

    if (berita === null) {
        return <NotFoundPage title={BERITA_NOT_FOUND_TITLE} />;
    }

    const contentHtml = markdownToHtml(berita.markdown_content);
    const formattedDate = berita.published_at
        ? new Date(berita.published_at).toLocaleDateString("id-ID", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
            })
        : null;

    return (
        <section className="internal-page w-full overflow-hidden bg-[var(--background)] font-sans">
            {/* Hero / Cover Image */}
            {berita.cover_image_link ? (
                <div className="relative w-full h-[300px] md:h-[420px] lg:h-[500px] bg-neutral-200">
                    <img
                        src={berita.cover_image_link}
                        alt={berita.judul}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                </div>
            ) : (
                <div className="relative w-full h-[230px] md:h-[270px] bg-neutral-300">
                    <div className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-400 to-black/85" />
                </div>
            )}

            {/* Content */}
            <div className="site-container flex flex-1">
                <article className="mx-auto w-full max-w-3xl py-16 md:py-20">
                    {/* Back link */}
                    <Link
                        href="/kabar/berita"
                        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#0c2b5e] transition-colors mb-8"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                            <path fillRule="evenodd" d="M17 10a.75.75 0 01-.75.75H5.612l4.158 3.96a.75.75 0 11-1.04 1.08l-5.5-5.25a.75.75 0 010-1.08l5.5-5.25a.75.75 0 111.04 1.08L5.612 9.25H16.25A.75.75 0 0117 10z" clipRule="evenodd" />
                        </svg>
                        Kembali ke Berita
                    </Link>

                    {/* Title */}
                    <h1 className="text-3xl font-bold text-[var(--foreground)] md:text-4xl lg:text-[2.75rem] leading-tight">
                        {berita.judul}
                    </h1>

                    {/* Meta */}
                    <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-slate-500 border-b border-gray-100 pb-8">
                        {formattedDate && (
                            <span className="flex items-center gap-1.5">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                                    <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2z" clipRule="evenodd" />
                                </svg>
                                {formattedDate}
                            </span>
                        )}
                        <span className="flex items-center gap-1.5">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                                <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" />
                            </svg>
                            {berita.uploaded_by}
                        </span>
                    </div>

                    {/* Markdown Content */}
                    <div
                        className="mt-8 text-slate-700 text-[15px] md:text-base"
                        dangerouslySetInnerHTML={{ __html: contentHtml }}
                    />
                </article>
            </div>
        </section>
    );
}
