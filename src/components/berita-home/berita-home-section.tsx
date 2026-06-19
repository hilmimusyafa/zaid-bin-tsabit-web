import Link from "next/link";
import { getBeritaPublished } from "../../actions/berita";
import { BeritaCard } from "../cards/cards";

export default async function BeritaHomeSection() {
    const beritas = await getBeritaPublished(2);

    return (
        <div className="px-12 py-12 md:px-16 md:py-16 lg:px-24 lg:py-24 xl:py-24 xl:px-36 bg-[var(--foreground)] text-white">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-3xl font-bold md:text-4xl">Berita</h2>
                <Link
                    href="/kabar/berita"
                    className="w-fit rounded-full border border-white/80 px-5 py-2 text-sm font-semibold transition-colors hover:bg-white hover:text-[var(--foreground)]"
                >
                    Berita Lainnya
                </Link>
            </div>

            {beritas.length === 0 ? (
                <div className="mt-10 py-16 text-center">
                    <p className="text-white/60 font-medium">Belum ada berita yang dipublikasikan.</p>
                </div>
            ) : (
                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    {beritas.map((berita) => (
                        <BeritaCard key={berita.id} berita={berita} />
                    ))}
                </div>
            )}
        </div>
    );
}
