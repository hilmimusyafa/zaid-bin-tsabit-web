import Link from "../components/link/link";
import { useParams } from "react-router-dom";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import { SITE_TITLE } from "../lib/metadata";

// Halaman "Coming Soon" yang ditampilkan saat link belum diisi di admin.
export default function ComingSoonPage() {
    const { itemName } = useParams<{ itemName: string }>();

    useDocumentMeta({
        title: `${itemName} Segera Hadir | ${SITE_TITLE}`,
        description: `${itemName} akan segera tersedia. Mohon ditunggu, ya!`,
    });

    return (
        <section className="internal-page w-full bg-[var(--background)] font-sans">
            <div className="site-container flex flex-1 flex-col items-center justify-center py-24 text-center">
                <div className="max-w-lg">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--accent)] text-[var(--accent)] font-semibold mb-8">
                        Coming Soon
                    </div>
                    <h1 className="text-4xl font-bold text-[var(--foreground)] mb-6 md:text-5xl">
                        {itemName} Segera Hadir
                    </h1>
                    <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                        {itemName} akan segera tersedia. Mohon ditunggu, ya!
                    </p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[var(--foreground)] text-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-colors font-semibold"
                    >
                        Kembali ke Beranda &rarr;
                    </Link>
                </div>
            </div>
        </section>
    );
}
