import type { Metadata } from "next";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import { BodyText } from "../../../components/static-default/bodytext";
import GradientBanner from "../../../components/layout/gradient-banner";

export const metadata: Metadata = {
    title: "Kurikulum | KOBER & TK IT Zaid bin Tsabit",
    description: "Kurikulum KOBER & TK IT Zaid bin Tsabit.",
};

export default function KurikulumPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Jelajahi Kami" image="/modules/raw/angklung.webp" />

            <SubNavbar
                section="jelajahi-kami"
                ariaLabel="Navigasi Jelajahi Kami"
            />

            <PageSection
                id="kurikulum"
                className="bg-white"
                spacing="editorial"
            >
                <SectionTitle>Kurikulum</SectionTitle>

                <div className="mt-9 grid gap-7 lg:grid-cols-2 lg:gap-x-16">
                    <BodyText>
                        Kurikulum KOBER & TK IT Zaid bin Tsabit dirancang untuk
                        membentuk generasi Qur’ani yang sehat jasmani dan
                        rohani, kreatif, mandiri, tangguh, berkarakter, serta
                        berakhlakul karimah. Proses pembelajaran dilaksanakan
                        melalui pendekatan bermain, tematik integratif, dan
                        pembelajaran mendalam (deep learning) yang berpusat pada
                        anak sesuai tahap perkembangannya.
                    </BodyText>
                    <BodyText>
                        Kurikulum mengintegrasikan penguatan nilai agama dan
                        budi pekerti, pengembangan jati diri, literasi,
                        numerasi, sains, teknologi, rekayasa, seni, serta
                        pengenalan budaya lokal Sunda dalam pengalaman belajar
                        sehari-hari. Berbagai kegiatan seperti proyek
                        sederhana, eksplorasi, pembelajaran sentra, dan outing
                        class dirancang untuk membantu anak belajar secara
                        aktif, menyenangkan, dan bermakna.
                    </BodyText>
                </div>
            </PageSection>

            <GradientBanner
                imageSrc="/modules/raw/playful.webp"
                imageAlt="Kegiatan pembelajaran dalam kurikulum sekolah"
                showBottomSpace
            >
                <BodyText className="pb-5 text-white md:pb-8">
                    Sekolah juga menerapkan prinsip pembelajaran yang
                    berkesadaran (mindful), bermakna (meaningful), dan
                    menggembirakan (joyful) agar setiap anak memperoleh
                    pengalaman belajar yang positif, kontekstual, dan sesuai
                    dengan tahap tumbuh kembangnya.
                </BodyText>
            </GradientBanner>
        </section>
    );
}
