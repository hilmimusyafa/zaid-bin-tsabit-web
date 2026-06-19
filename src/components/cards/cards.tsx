import Link from "next/link";
import type { BeritaItem } from "../../types/berita.type";

interface BeritaCardProps {
    berita: BeritaItem;
}

export const BeritaCard = ({ berita }: BeritaCardProps) => {
    const formattedDate = berita.published_at
        ? new Date(berita.published_at).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
        })
        : null;

    // Strip markdown untuk preview text
    const previewText = berita.markdown_content
        .replace(/#{1,6}\s+/g, "")
        .replace(/\*{1,3}(.+?)\*{1,3}/g, "$1")
        .replace(/_{1,3}(.+?)_{1,3}/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/!\[([^\]]*)\]\([^)]+\)/g, "")
        .replace(/[-*_]{3,}/g, "")
        .replace(/^\s*[-*]\s+/gm, "")
        .replace(/^\s*\d+\.\s+/gm, "")
        .trim();

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-sm outline outline-1 outline-gray-100 transition-all duration-300 hover:shadow-xl hover:outline-gray-200">
            {/* Image Thumbnail */}
            <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                {berita.cover_image_link ? (
                    <img
                        src={berita.cover_image_link}
                        alt={berita.judul}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-12 w-12 text-slate-300">
                            <path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clipRule="evenodd" />
                        </svg>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-8">
                {/* Date */}
                {formattedDate && (
                    <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-400">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5">
                            <path fillRule="evenodd" d="M5.75 2a.75.75 0 01.75.75V4h7V2.75a.75.75 0 011.5 0V4h.25A2.75 2.75 0 0118 6.75v8.5A2.75 2.75 0 0115.25 18H4.75A2.75 2.75 0 012 15.25v-8.5A2.75 2.75 0 014.75 4H5V2.75A.75.75 0 015.75 2z" clipRule="evenodd" />
                        </svg>
                        {formattedDate}
                    </p>
                )}

                {/* Title */}
                <h2 className="line-clamp-2 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#0c2b5e]">
                    {berita.judul}
                </h2>

                {/* Read More Link */}
                <div className="mt-4 pt-4">
                    <Link
                        href={`/kabar/berita/${berita.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0c2b5e] transition-colors hover:text-[#043677]"
                    >
                        Baca Selengkapnya
                    </Link>
                </div>
            </div>
        </article>
    );
};

interface BeritaCardsProps {
    beritas: BeritaItem[];
}

const BeritaCards = ({ beritas }: BeritaCardsProps) => (
    <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {beritas.map((berita) => (
            <BeritaCard key={berita.id} berita={berita} />
        ))}
    </div>
);

export default BeritaCards;
