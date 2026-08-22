import type { Metadata } from "next";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import { BodyText } from "../../../components/static-default/bodytext";
import GradientBanner from "../../../components/layout/gradient-banner";
import AlumniChart from "./alumni-chart";

export const metadata: Metadata = {
    title: "Alumni & Sebaran | KOBER & TK IT Zaid bin Tsabit",
    description:
        "Informasi alumni dan sebaran lulusan Kelompok B TK IT Zaid bin Tsabit.",
};

const distribution = [
    ["Jumlah lulusan tahun ajaran terakhir", "90 anak"],
    ["SD Islam/SDIT", "85%"],
    ["SD Negeri", "10%"],
    ["MI", "3%"],
    ["Sekolah lainnya", "2%"],
];

export default function AlumniSebaranPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Tentang Kami" image="/modules/raw/zaid.webp" />

            <SubNavbar section="tentang-kami" ariaLabel="Navigasi Tentang Kami" />

            <PageSection
                id="alumni-sebaran"
                className="bg-white"
                spacing="editorial"
            >
                <SectionTitle>Alumni & Sebaran</SectionTitle>

                <div className="mt-9 grid gap-7 lg:grid-cols-2 lg:gap-x-16">
                    <BodyText>
                        Alumni TK IT Zaid bin Tsabit merupakan bagian dari
                        keluarga besar sekolah yang telah menyelesaikan
                        pendidikan usia dini dengan bekal nilai-nilai Qur’ani,
                        karakter Islami, kemandirian, keterampilan sosial, serta
                        kesiapan belajar untuk melanjutkan ke jenjang pendidikan
                        dasar.
                    </BodyText>
                    <BodyText>
                        Lulusan Kelompok B dibimbing agar memiliki kesiapan
                        memasuki SD/MI melalui penguatan nilai agama dan budi
                        pekerti, perkembangan sosial-emosional, kemampuan
                        bahasa, motorik, literasi dasar, numerasi awal,
                        kreativitas, serta pembentukan sikap mandiri sesuai
                        tahap perkembangan anak.
                    </BodyText>
                </div>
            </PageSection>
            <PageSection className="bg-[var(--foreground)]" spacing="editorial">
                <div>
                    <h3 className="text-xl font-bold text-white md:text-2xl">
                        Infografis Diagram Sebaran
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-white/80 md:text-[15px]">
                        Diagram dan persentase sebaran lulusan Kelompok B TK IT Zaid bin Tsabit ke Sekolah Dasar / MI.
                    </p>

                    <AlumniChart />

                    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
                        {distribution.map(([label, value]) => (
                            <article
                                key={label}
                                className="flex flex-col justify-between rounded-2xl bg-white p-6 shadow-md transition-transform duration-200 hover:-translate-y-1"
                            >
                                <p className="text-3xl font-extrabold text-[var(--foreground)]">
                                    {value}
                                </p>
                                <p className="mt-4 text-sm font-medium leading-6 text-slate-700">
                                    {label}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </PageSection>
            
            <GradientBanner
                imageSrc="/modules/raw/zaid.webp"
                imageAlt="Lingkungan sekolah tujuan para alumni"
            >
                <BodyText className="pb-5 text-white md:pb-8">
                    Sebaran lulusan TK IT Zaid bin Tsabit mencakup berbagai
                    sekolah dasar negeri maupun swasta, dengan mayoritas
                    melanjutkan pendidikan ke sekolah berbasis Islam sebagai
                    bagian dari upaya keberlanjutan pendidikan agama dan
                    pembentukan karakter anak.
                </BodyText>
            </GradientBanner>

            <PageSection className="bg-white" spacing="default">
                <div className="grid gap-7 lg:grid-cols-2 lg:gap-x-16">
                    <BodyText>
                        Beberapa alumni melanjutkan pendidikan ke sekolah negeri
                        seperti SDN Karang Pawulang, SDN Buah Batu, SDN
                        Jakapurwa, SDN Ciganitri, dan SDB Cipagalo. Selain itu,
                        sebagian besar lulusan juga melanjutkan ke berbagai
                        sekolah Islam terpadu dan swasta berbasis Islam, di
                        antaranya SD Ar Rafi, SD Al Aitam, SDIT Persis, SD Al
                        Azhar, SD Fitrah Insani, SDIT Luqmanul Hakim, SD Darul
                        Hikam, SD Binekas, dan SD Inspiratif.
                    </BodyText>
                    <BodyText>
                        Sebagai bagian dari komitmen sekolah dalam membentuk
                        generasi yang siap melanjutkan pendidikan, TK IT Zaid
                        bin Tsabit terus membekali peserta didik dengan
                        nilai-nilai keislaman, adab, kemandirian, kesiapan
                        literasi dan numerasi, serta keterampilan sosial yang
                        mendukung transisi belajar menuju jenjang berikutnya.
                    </BodyText>
                </div>
            </PageSection>
        </section>
    );
}
