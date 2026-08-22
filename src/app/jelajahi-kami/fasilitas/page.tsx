import type { Metadata } from "next";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import { BodyText } from "../../../components/static-default/bodytext";
import FeatureGrid, { type FeatureItem } from "../../../components/cards/feature-grid";

export const metadata: Metadata = {
    title: "Fasilitas | KOBER & TK IT Zaid Bin Tsabit Bandung",
    description:
        "Fasilitas belajar, sentra pembelajaran, kolam renang, area bermain, dan sarana pendukung di KOBER & TK IT Zaid Bin Tsabit Bandung.",
};

// Kategori 1: Sentra Pembelajaran
const sentraFacilities: FeatureItem[] = [
    {
        title: "Sentra Agama",
        description:
            "Mendukung penguatan nilai Islam, doa, hafalan Al-Qur'an, akhlak, dan pembiasaan ibadah harian.",
        image: "/modules/raw/islamic.webp",
    },
    {
        title: "Sentra Persiapan",
        description:
            "Digunakan untuk stimulasi literasi baca-tulis, numerasi dasar, dan pengenalan konsep pra-sekolah.",
        image: "/modules/raw/learning.webp",
    },
    {
        title: "Sentra Bahan Alam & Sains",
        description:
            "Tempat anak mengeksplorasi tekstur alam, percobaan ilmiah sederhana, dan menumbuhkan rasa ingin tahu.",
        image: "/modules/raw/science.webp",
    },
    {
        title: "Sentra Seni & Motorik",
        description:
            "Mendukung kegiatan menggambar, mewarnai, menari, musik, serta melatih motorik halus dan kasar.",
        image: "/modules/raw/art.webp",
    },
    {
        title: "Sentra Bermain Peran",
        description:
            "Melatih kemampuan berbahasa, kecerdasan sosial-emosional, empati, imajinasi, dan interaksi kelompok.",
        image: "/modules/raw/fun.webp",
    },
    {
        title: "Sentra Balok",
        description:
            "Melatih kreativitas spasial, kemampuan konstruksi, koordinasi mata-tangan, serta pemecahan masalah.",
        image: "/modules/raw/block.webp",
    },
];

// Kategori 2: Olahraga & Area Bermain
const sportsFacilities: FeatureItem[] = [
    {
        title: "Kolam Renang Anak",
        description:
            "Kolam renang khusus anak yang aman untuk kegiatan olahraga renang, pengenalan ketangkasan air, dan rekreasi.",
        image: "/modules/raw/pool.webp",
    },
    {
        title: "Area Bermain",
        description:
            "Taman bermain luar ruangan yang luas dan aman untuk melatih ketangkasan fisik, keberanian, dan sosialisasi.",
        image: "/modules/raw/playground.webp",
    },
    {
        title: "Media & Alat Olahraga",
        description:
            "Peralatan dan sarana olahraga terarah yang dirancang khusus untuk mendukung perkembangan fisik anak usia dini.",
        image: "/modules/raw/sport.webp",
    },
];

// Kategori 3: Ruang Kelas & Utama
const mainFacilities: FeatureItem[] = [
    {
        title: "Ruang Belajar Ramah Anak",
        description:
            "Ruang kelas yang terang, bersih, aman, dan nyaman untuk mendukung pembelajaran tematik dan diskusi kelompok.",
        image: "/modules/raw/facilities.webp",
    },
    {
        title: "Media Bermain Edukatif (APE)",
        description:
            "Beragam Alat Permainan Edukatif yang lengkap dan interaktif sesuai dengan tahap perkembangan usia anak.",
        image: "/modules/raw/toy.webp",
    },
    {
        title: "Lingkungan Bersih dan Nyaman",
        description:
            "Kebersihan dan kenyamanan lingkungan sekolah untuk menunjang kegiatan belajar dan bermain anak.",
        image: "/modules/raw/clean.webp",
    },
];

// Kategori 4: Lingkungan & Pendukung
const supportFacilities: FeatureItem[] = [
    {
        title: "Lingkungan Islami & Aman",
        description:
            "Lingkungan sekolah terpagar yang aman, asri, dan menanamkan pembiasaan karakter Islami sepanjang hari.",
        image: "/modules/raw/zaid.webp",
    },
    {
        title: "Guru & Pendamping Berpengalaman",
        description:
            "Pendampingan intensif dari ustazah dan pendidik yang sabar, ramah, dan berpengalaman dalam PAUD.",
        image: "/modules/raw/teacher.webp",
    },
];

export default function FasilitasPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero
                title="Jelajahi Kami"
                image="/modules/raw/facilities.webp"
            />

            <SubNavbar
                section="jelajahi-kami"
                ariaLabel="Navigasi Jelajahi Kami"
            />

            {/* Intro & Overview */}
            <PageSection
                id="fasilitas"
                className="bg-white"
                spacing="editorial"
            >
                <SectionTitle>Fasilitas Sekolah</SectionTitle>

                <div className="mt-9 grid gap-7 lg:grid-cols-2 lg:gap-x-16">
                    <BodyText>
                        Fasilitas KOBER &amp; TK IT Zaid Bin Tsabit dirancang khusus untuk
                        menciptakan lingkungan belajar yang aman, nyaman, Islami, dan ramah anak.
                        Seluruh sarana dan prasarana dikelompokkan ke dalam beberapa kategori utama
                        guna mendukung tumbuh kembang anak secara seimbang dan holistik.
                    </BodyText>
                    <BodyText>
                        Mulai dari sentra pembelajaran interaktif, area olahraga dan kolam renang anak,
                        hingga ruang kelas dan sarana sanitasi yang higienis, sekolah berkomitmen
                        memberikan pengalaman belajar yang mengesankan serta menyenangkan setiap hari.
                    </BodyText>
                </div>
            </PageSection>

            {/* Kategori 01: Sentra Pembelajaran */}
            <PageSection className="bg-[var(--foreground)]" spacing="editorial">
                <FeatureGrid
                    title="Sentra Pembelajaran"
                    titleClassName="text-[var(--background)]"
                    subtitle="Area belajar berbasis sentra untuk melatih berbagai aspek perkembangan anak."
                    subtitleClassName="text-[var(--background)]/80"
                    items={sentraFacilities}
                    variant="image"
                    scrollable
                    noBorder
                />
            </PageSection>

            {/* Kategori 02: Olahraga & Area Bermain */}
            <PageSection spacing="editorial">
                <FeatureGrid
                    title="Olahraga &amp; Area Bermain"
                    titleClassName="text-[var(--foreground)]"
                    subtitle="Sarana fisik dan ketangkasan anak termasuk kolam renang serta taman bermain outdoor."
                    subtitleClassName="text-slate-600"
                    items={sportsFacilities}
                    variant="image"
                    columns={3}
                    noBorder
                />
            </PageSection>

            {/* Kategori 03: Ruang Kelas & Sarana Utama */}
            <PageSection className="bg-[var(--foreground)]" spacing="editorial">
                <FeatureGrid
                    title="Ruang Kelas &amp; Sarana Utama"
                    titleClassName="text-[var(--background)]"
                    subtitle="Ruang belajar utama, media edukatif, dan fasilitas sanitasi higienis."
                    subtitleClassName="text-[var(--background)]/80"
                    items={mainFacilities}
                    variant="image"
                    columns={3}
                    noBorder
                />
            </PageSection>

            {/* Kategori 04: Lingkungan & Pendukung */}
            <PageSection className="bg-slate-50" spacing="editorial">
                <FeatureGrid
                    title="Lingkungan &amp; Pendukung"
                    titleClassName="text-[var(--foreground)]"
                    subtitle="Suasana sekolah Islami yang aman serta pendampingan guru berpengalaman."
                    subtitleClassName="text-slate-600"
                    items={supportFacilities}
                    variant="image"
                    columns={2}
                    noBorder
                />
            </PageSection>
        </section>
    );
}

