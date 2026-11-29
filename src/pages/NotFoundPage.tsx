import { useDocumentMeta } from "../hooks/useDocumentMeta";

interface NotFoundPageProps {
    // Sama seperti <title> halaman 404 bawaan Next.js.
    title?: string;
}

// Tampilan 404 sederhana menggantikan halaman 404 bawaan Next.js.
export default function NotFoundPage({ title = "404: This page could not be found." }: NotFoundPageProps) {
    useDocumentMeta({ title });

    return (
        <section className="internal-page w-full bg-[var(--background)] font-sans">
            <div className="site-container flex flex-1 flex-col items-center justify-center py-24 text-center">
                <p className="text-5xl font-bold text-[var(--foreground)]">404</p>
                <p className="mt-4 text-base text-slate-600">This page could not be found.</p>
            </div>
        </section>
    );
}
