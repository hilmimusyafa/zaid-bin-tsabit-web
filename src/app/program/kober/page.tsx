import type { Metadata } from "next";
import Image from "next/image";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import DotList from "../../../components/list/dot-list";
import DetailTable from "../../../components/list/detail-table";
import FeatureGrid from "../../../components/cards/feature-grid";
import ScheduleCard from "../../../components/cards/schedule-card";
import GradientBanner from "../../../components/layout/gradient-banner";

export const metadata: Metadata = {
    title: "Program KOBER | KOBER & TK IT Zaid bin Tsabit",
    description:
        "Deskripsi, aktivitas, capaian, jadwal, fasilitas, dan syarat pendaftaran Program KOBER Zaid bin Tsabit.",
};

const activities = [
    {
        title: "Pembiasaan Islami",
        description:
            "Berdoa, mengenal adab harian, hafalan pendek, dan pembiasaan akhlak baik.",
        image: "/modules/raw/islamic.webp",
    },
    {
        title: "Bermain Sensorimotor",
        description:
            "Kegiatan gerak, bermain bahan alam, meronce, menyusun, dan aktivitas motorik halus-kasar.",
        image: "/modules/raw/toy.webp",
    },
    {
        title: "Bercerita dan Bernyanyi",
        description:
            "Mengembangkan bahasa, kosakata, keberanian, dan ekspresi anak.",
        image: "/modules/raw/story.webp",
    },
    {
        title: "Bermain Peran",
        description:
            "Anak belajar bersosialisasi, berbagi, bergantian, dan mengenal lingkungan sekitar.",
        image: "/modules/raw/fun.webp",
    },
    {
        title: "Seni dan Kreativitas",
        description:
            "Menggambar, mewarnai, menempel, menari, musik sederhana, dan eksplorasi warna.",
        image: "/modules/raw/art.webp",
    },
    {
        title: "Pengenalan Budaya",
        description:
            "Mengenal permainan tradisional, lagu Sunda, makanan khas, dan nilai silih asah, silih asuh.",
        image: "/modules/raw/music.webp",
    },
    {
        title: "Kegiatan Outdoor",
        description:
            "Bermain bebas terarah untuk melatih motorik, keberanian, dan interaksi sosial.",
        image: "/modules/raw/outdoor.webp",
    },
];

const outcomes = [
    "Anak mulai mengenal Allah SWT melalui doa, adab, dan pembiasaan Islami.",
    "Anak mampu beradaptasi dengan lingkungan sekolah.",
    "Anak mulai mandiri dalam aktivitas sederhana.",
    "Anak mampu berinteraksi dengan guru dan teman.",
    "Anak menunjukkan perkembangan motorik kasar dan halus.",
    "Anak mulai berani berbicara, bernyanyi, bercerita, dan mengekspresikan diri.",
    "Anak mulai mengenal warna, bentuk, angka, huruf, benda sekitar, dan lingkungan.",
];

const dailyFlow: [string, string][] = [
    ["Penyambutan", "Anak disambut guru, salam, dan adaptasi suasana."],
    ["Kegiatan Awal", "Doa, lagu, circle time, cerita pendek."],
    [
        "Kegiatan Inti",
        "Bermain Area, eksplorasi, seni, motorik, atau proyek sederhana.",
    ],
    ["Istirahat", "Makan bersama dan pembiasaan adab makan."],
    ["Penutup", "Refleksi sederhana, apresiasi, doa pulang."],
];

const facilities = [
    "Ruang belajar ramah anak.",
    "Area bermain dan aktivitas motorik.",
    "Media bermain edukatif.",
    "Area seni dan motorik.",
    "Area bermain peran.",
    "Area bahan alam dan sains sederhana.",
    "Pendampingan guru sesuai kebutuhan anak.",
    "Lingkungan sekolah Islami, aman, dan nyaman.",
];

const requirements = [
    "Anak usia sekitar 3–4 tahun.",
    "Mengisi formulir pendaftaran.",
    "Fotokopi Akta Kelahiran.",
    "Fotokopi Kartu Keluarga.",
    "Fotokopi KTP orang tua/wali.",
    "Pas foto anak.",
    "Mengikuti observasi awal atau wawancara orang tua.",
    "Melengkapi administrasi pendaftaran sesuai ketentuan sekolah.",
];

const koberSchedule: [string, string][] = [
    ["Senin - Kamis", "08.00 - 11.00"],
    ["Jumat", "07.30 - 10.30"],
];

export default function KoberPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Program" image="/modules/raw/read.webp" />

            <SubNavbar section="program" ariaLabel="Navigasi Program" />

            <PageSection
                id="kober"
                className="bg-white"
                spacing="editorial"
            >
                <SectionTitle>Kelompok Bermain (KOBER)</SectionTitle>

                <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
                    <div>
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Deskripsi
                        </h3>
                        <div className="mt-7 space-y-7 text-justify text-sm leading-7 text-slate-700 md:text-[15px]">
                            <p>
                                Program KOBER TK IT Zaid bin Tsabit merupakan
                                layanan Pendidikan Anak Usia Dini (PAUD) yang
                                dirancang untuk mendampingi anak pada tahap awal
                                perkembangan sebelum memasuki jenjang Taman
                                Kanak-Kanak. Program ini bertujuan membantu anak
                                mengenal lingkungan sekolah, membangun rasa aman
                                dan nyaman, serta mengembangkan kemandirian,
                                kemampuan sosial, bahasa, dan motorik melalui
                                pengalaman belajar yang sesuai dengan tahap
                                perkembangannya.
                            </p>
                            <p>
                                Selain itu, KOBER TK IT Zaid bin Tsabit
                                menanamkan pembiasaan nilai-nilai Islam sejak
                                dini melalui kegiatan sederhana yang dekat
                                dengan keseharian anak, seperti doa, adab, dan
                                pembentukan karakter Islami.
                            </p>
                            <p>
                                Proses pembelajaran dilaksanakan melalui
                                kegiatan bermain yang menyenangkan, eksploratif,
                                dan bermakna, sehingga anak dapat belajar secara
                                aktif sambil mengembangkan rasa ingin tahu,
                                kreativitas, serta kepercayaan diri dalam
                                suasana belajar yang hangat dan ramah anak.
                            </p>
                        </div>
                    </div>

                    <div className="relative min-h-[340px] overflow-hidden rounded-2xl bg-slate-200 shadow-lg sm:min-h-[460px]">
                        <Image
                            src="/modules/raw/kober.webp"
                            alt="Kegiatan Program KOBER"
                            fill
                            sizes="(min-width: 1024px) 54vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </PageSection>

            <PageSection className="bg-[var(--foreground)]" spacing="editorial">
                <FeatureGrid
                    title="Aktivitas KOBER"
                    titleClassName="text-[var(--background)]"
                    items={activities}
                    variant="image"
                    scrollable
                    noBorder
                />
            </PageSection>

            <PageSection className="" spacing="editorial">
                <div className="grid gap-6 lg:grid-cols-2">
                    <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Fasilitas KOBER
                        </h3>
                        <div className="mt-7">
                            <DotList items={facilities} />
                        </div>
                    </article>

                    <article className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
                        <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                            Syarat Pendaftaran KOBER
                        </h3>
                        <p className="mt-5 text-sm leading-7 text-slate-700">
                            Perlu disesuaikan dengan kebijakan sekolah. Umumnya:
                        </p>
                        <div className="mt-5">
                            <DotList items={requirements} />
                        </div>
                    </article>
                </div>
            </PageSection>
            
            <GradientBanner
                imageSrc="/modules/raw/read.webp"
                imageAlt="Aktivitas belajar anak"
                imageHeightClass="h-[300px] sm:h-[400px] lg:h-[520px]"
                containerClassName="lg:grid-cols-[0.92fr_1.08fr] lg:gap-16"
            >
                <article className="rounded-2xl bg-white p-7 shadow-lg md:p-10">
                    <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                        Capaian KOBER
                    </h3>
                    <p className="mt-5 text-sm leading-7 text-slate-700">
                        Capaian yang diharapkan:
                    </p>
                    <div className="mt-5">
                        <DotList items={outcomes} />
                    </div>
                </article>
            </GradientBanner>

            <PageSection className="bg-white" spacing="editorial">
                <h3 className="text-xl font-bold text-[var(--foreground)] md:text-2xl">
                    Jadwal KOBER
                </h3>
                <p className="mt-5 max-w-4xl text-sm leading-7 text-slate-700 md:text-[15px]">
                    Jadwal umum: Senin–Jumat (3 hari sekolah dalam seminggu),
                    menyesuaikan kalender pendidikan dan kebutuhan perkembangan
                    anak.
                </p>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <ScheduleCard title="KOBER" slots={koberSchedule} />
                </div>

                <h4 className="mt-10 text-lg font-bold text-[var(--foreground)]">
                    Contoh alur kegiatan harian KOBER:
                </h4>
                <DetailTable items={dailyFlow} />
            </PageSection>
        </section>
    );
}
