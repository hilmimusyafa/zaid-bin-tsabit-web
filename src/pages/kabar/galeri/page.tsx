import { useEffect, useState } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { getGallery } from "../../../lib/api";
import GaleriClient from "./galeri-client";
import type { GalleryYear } from "../../../types/gallery";

// Sebelumnya server component (force-dynamic); kini memuat galeri via API
// (proxy Apps Script di server/ dengan cache 5 menit, seperti next revalidate).
export default function GaleriPage() {
    const [galleries, setGalleries] = useState<GalleryYear[] | null>(null);

    useEffect(() => {
        let isMounted = true;

        getGallery().then((data) => {
            if (isMounted) setGalleries(data);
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
                id="galeri"
                className="internal-content-section bg-[var(--background)]"
                spacing="editorial"
            >
                {galleries === null ? (
                    <div className="rounded-lg bg-white p-8 text-center outline outline-1 outline-gray-300">
                        <p className="text-sm text-slate-500">Memuat galeri...</p>
                    </div>
                ) : (
                    <GaleriClient galleries={galleries} />
                )}
            </PageSection>
        </section>
    );
}
