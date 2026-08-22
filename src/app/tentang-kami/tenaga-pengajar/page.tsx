import type { Metadata } from "next";
import Image from "next/image";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";
import { SectionTitle } from "../../../components/section-title/section-title";
import { BodyText } from "../../../components/static-default/bodytext";
import GradientBanner from "../../../components/layout/gradient-banner";

export const metadata: Metadata = {
    title: "Guru & Staff | KOBER & TK IT Zaid bin Tsabit",
    description: "Guru dan staff KOBER & TK IT Zaid bin Tsabit.",
};

const educatorRoles = [
    {
        title: "Pendamping Tumbuh Kembang",
        description:
            "Guru mendampingi kebutuhan perkembangan bahasa, sosial-emosional, motorik, kognitif, spiritual, dan kemandirian anak.",
    },
    {
        title: "Teladan Nilai Islami",
        description:
            "Pembiasaan doa, adab, akhlak, ibadah, tahsin, dan tahfizh diperkenalkan melalui keteladanan dalam kegiatan sehari-hari.",
    },
    {
        title: "Perancang Pembelajaran",
        description:
            "Guru menyiapkan kegiatan bermain, sentra, proyek, seni, sains, dan eksplorasi yang sesuai dengan tahap perkembangan anak.",
    },
    {
        title: "Mitra Orang Tua",
        description:
            "Sekolah dan keluarga berkolaborasi melalui komunikasi perkembangan anak, parenting, family gathering, dan kegiatan bersama.",
    },
];

export default function GuruStaffPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Tentang Kami" image="/modules/raw/zaid.webp" />

            <SubNavbar section="tentang-kami" ariaLabel="Navigasi Tentang Kami" />

            <PageSection
                id="guru-staff"
                className="bg-white"
                spacing="editorial"
            >
                <SectionTitle>Guru & Staff</SectionTitle>

                <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
                    <div className="space-y-4">
                        <BodyText>
                            Tenaga pendidik dan pendamping KOBER &amp; TK IT Zaid Bin
                            Tsabit berkomitmen menghadirkan ruang tumbuh yang aman,
                            hangat, Islami, dan bermakna bagi setiap anak. Kami percaya
                            bahwa setiap anak memiliki keunikan dan potensi emas yang
                            perlu dipupuk dengan penuh kasih sayang, kesabaran, serta
                            keteladanan.
                        </BodyText>
                        <BodyText>
                            Melalui pendekatan pembelajaran yang berpusat pada anak dan
                            berbasis bermain (play-based learning), para pendidik kami siap
                            mendampingi tumbuh kembang anak secara holistik—mencakup aspek
                            spiritual, kognitif, sosial-emosional, dan fisik-motorik—guna
                            membentuk fondasi karakter Qur&apos;ani yang kuat sejak usia
                            dini.
                        </BodyText>
                    </div>

                    <div className="relative min-h-[300px] overflow-hidden rounded-2xl bg-slate-200 shadow-lg sm:min-h-[390px]">
                        <Image
                            src="/modules/raw/teacher.webp"
                            alt="Guru mendampingi kegiatan belajar"
                            fill
                            sizes="(min-width: 1024px) 54vw, 100vw"
                            className="object-cover"
                        />
                    </div>
                </div>
            </PageSection>

            <PageSection className="bg-[var(--foreground)]" spacing="editorial">
                <div className="grid gap-5 md:grid-cols-2">
                    {educatorRoles.map((role, index) => (
                        <article
                            key={role.title}
                            className="rounded-2xl bg-white p-7 shadow-sm"
                        >
                            <div className="flex items-start gap-4">
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--foreground)]">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <div>
                                    <h3 className="text-lg font-bold text-[var(--foreground)]">
                                        {role.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-6 text-slate-600">
                                        {role.description}
                                    </p>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </PageSection>

            <GradientBanner
                imageSrc="/modules/raw/trophy.webp"
                imageAlt="Koleksi prestasi sekolah"
                showBottomSpace
            >
                <p className="text-sm font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
                    Apresiasi Pendidik
                </p>
                <h3 className="mt-4 text-xl font-bold md:text-2xl">
                    Bertumbuh bersama kualitas pendidikan
                </h3>
                <p className="mt-4 text-sm leading-7 text-white/80 md:text-[15px]">
                    Komitmen pengembangan mutu sekolah turut mendapat
                    apresiasi melalui penghargaan Guru Berprestasi
                    tingkat Kabupaten Bandung pada 2019 dan Kepala
                    Sekolah Berprestasi tingkat Kabupaten Bandung
                    pada 2020.
                </p>
            </GradientBanner>
        </section>
    );
}
