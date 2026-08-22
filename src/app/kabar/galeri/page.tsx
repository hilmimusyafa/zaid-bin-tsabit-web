import type { Metadata } from "next";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { getGallery } from "../../../lib/gallery";
import GaleriClient from "./galeri-client";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
    title: "Galeri | TK & Kober Zaid Bin Tsabit Bandung",
    description:
    "Galeri foto dan video kegiatan di TK & Kober Zaid Bin Tsabit Bandung.",
};

export default async function GaleriPage() {
    const galleries = await getGallery();

    return (
        <section className="internal-page w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Berita & Galeri" image="/modules/raw/trophy.webp" />
            
            <SubNavbar section="kabar" ariaLabel="Navigasi Kabar" />

            <PageSection
                id="galeri"
                className="internal-content-section bg-[var(--background)]"
                spacing="editorial"
            >
                <GaleriClient galleries={galleries} />
            </PageSection>
        </section>
    );
}
