import type { Metadata } from "next";
import Image from "next/image";
import type { ReactNode } from "react";
import { SectionTitle } from "../../../components/section-title/section-title";
import { BodyText } from "../../../components/static-default/bodytext";
import SubNavbar from "../../../components/subnavbar/subnavbar";
import { PageHero, PageSection } from "../../../components/layout/page-layout";

export const metadata: Metadata = {
    title: "Tentang Kami | KOBER & TK IT Zaid bin Tsabit",
    description:
        "Deskripsi dan sejarah KOBER & TK IT Zaid bin Tsabit di Bojongsoang, Kabupaten Bandung.",
};

export default function TentangKamiPage() {
    return (
        <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
            <PageHero title="Tentang Kami" image="/modules/raw/zaid.webp" />

            <SubNavbar section="tentang-kami" ariaLabel="Navigasi Tentang Kami" />

            <PageSection id="deskripsi" className="bg-white">
                <SectionTitle>Deskripsi</SectionTitle>

                <div className="mt-9 grid gap-7 lg:grid-cols-2 lg:gap-x-16">
                    <BodyText>
                        KOBER & TK IT Zaid bin Tsabit merupakan lembaga
                        Pendidikan Anak Usia Dini (PAUD) berbasis Islam
                        terpadu yang berlokasi di Komplek Griya Bandung Asri
                        2 Blok D3 No. 14, Desa Cipagalo, Kecamatan
                        Bojongsoang, Kabupaten Bandung. Lembaga ini
                        menyelenggarakan layanan pendidikan bagi anak usia
                        dini melalui program KOBER, TK Kelompok A, dan TK
                        Kelompok B.
                    </BodyText>

                    <BodyText>
                        Sebagai sekolah Islam terpadu, KOBER & TK IT Zaid bin
                        Tsabit berkomitmen menghadirkan pembelajaran yang
                        berkualitas, menyenangkan, kontekstual, serta
                        berlandaskan nilai-nilai Islam. Proses pembelajaran
                        dirancang untuk membentuk generasi Qur’ani yang sehat
                        jasmani dan rohani, kreatif, mandiri, tangguh,
                        berkarakter, serta berakhlakul karimah.
                    </BodyText>
                </div>
            </PageSection>

            <section className="bg-[linear-gradient(to_bottom,var(--foreground)_0%,var(--foreground)_82%,var(--accent)_82%,var(--accent)_100%)]">
                <div className="site-container section-spacing grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                    <BodyText className="pb-5 text-white md:pb-8">
                        Kurikulum yang diterapkan mengacu pada semangat
                        Merdeka Belajar dan pendekatan Deep Learning melalui
                        pembelajaran yang joyful, mindful, dan meaningful.
                        Anak-anak belajar melalui berbagai kegiatan bermain,
                        eksplorasi, proyek sederhana, pembiasaan ibadah,
                        penguatan karakter Islami, serta pengenalan budaya
                        lokal Sunda dan lingkungan sekitar sebagai bagian
                        dari pengalaman belajar yang bermakna.
                    </BodyText>

                    <div className="-mb-20 overflow-hidden rounded-2xl bg-slate-200 shadow-[0_18px_50px_rgba(2,25,58,0.22)] md:-mb-24 lg:-my-24">
                        <Image
                            src="/modules/raw/read.webp"
                            alt="Aktivitas membaca bersama"
                            width={6000}
                            height={4000}
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="h-[260px] w-full object-cover sm:h-[320px] lg:h-[370px]"
                        />
                    </div>
                </div>
            </section>

            <PageSection id="sejarah" className="bg-[var(--background)]">
                <SectionTitle>Sejarah</SectionTitle>

                <div className="mt-9 grid gap-7 lg:grid-cols-2 lg:gap-x-16">
                    <BodyText>
                        Berawal dari semangat menghadirkan pendidikan Islam
                        yang berkualitas sejak usia dini, KOBER & TK IT Zaid
                        bin Tsabit didirikan pada tahun 2006 di bawah naungan
                        Yayasan Pendidikan Sosial & Keagamaan Zaid bin Tsabit.
                        Berlokasi di lingkungan Bojongsoang, Kabupaten
                        Bandung, sekolah ini hadir sebagai ruang tumbuh yang
                        aman, hangat, dan bermakna bagi anak-anak pada masa
                        emas perkembangannya.
                    </BodyText>

                    <BodyText>
                        Sejak awal berdiri, KOBER & TK IT Zaid bin Tsabit
                        memiliki komitmen untuk tidak hanya mengenalkan
                        pendidikan akademik dasar, tetapi juga menanamkan
                        nilai-nilai Islam, pembentukan karakter, kecintaan
                        terhadap Al-Qur’an, serta kebiasaan baik dalam
                        kehidupan sehari-hari. Dengan pendekatan belajar
                        yang menyenangkan dan sesuai tahap perkembangan anak,
                        sekolah terus bertumbuh bersama kepercayaan
                        masyarakat.
                    </BodyText>
                </div>
            </PageSection>

            <section className="site-container section-spacing grid items-end lg:grid-cols-[1.08fr_0.92fr]">
                <div className="overflow-hidden rounded-2xl bg-slate-200 shadow-lg">
                    <Image
                        src="/modules/raw/school.webp"
                        alt="Suasana pembelajaran di sekolah"
                        width={6000}
                        height={4000}
                        sizes="(min-width: 1024px) 54vw, 100vw"
                        className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[520px]"
                    />
                </div>

                <div className="relative z-10 mx-4 -mt-8 rounded-2xl bg-white p-7 shadow-[0_18px_45px_rgba(15,23,42,0.12)] sm:mx-8 sm:p-10 lg:mx-0 lg:mb-10 lg:-ml-12 lg:mt-0 lg:rounded-l-2xl lg:p-12">
                    <BodyText>
                        Perjalanan sekolah menunjukkan perkembangan yang
                        positif dari tahun ke tahun. Dimulai dengan sekitar
                        60 peserta didik pada tahun pertama, jumlah murid
                        terus meningkat hingga mencapai lebih dari 160
                        peserta didik pada periode 2023–2025. Pertumbuhan ini
                        menjadi salah satu bentuk kepercayaan orang tua
                        terhadap kualitas pendidikan dan lingkungan belajar
                        yang dihadirkan sekolah.
                    </BodyText>
                </div>
            </section>

            <PageSection className="bg-white">
                <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
                    <div className="space-y-7">
                        <BodyText>
                            Dalam perjalanannya, KOBER & TK IT Zaid bin Tsabit
                            terus memperkuat kualitas layanan pendidikan melalui
                            pengembangan Kurikulum Satuan Pendidikan,
                            pembelajaran berbasis sentra, penguatan tahsin dan
                            tahfizh, budaya lokal Sunda, serta kolaborasi aktif
                            bersama orang tua dan masyarakat. Sekolah juga
                            berhasil meraih Akreditasi A sebagai bentuk
                            pengakuan terhadap mutu layanan pendidikan yang
                            diberikan.
                        </BodyText>

                        <BodyText>
                            Tidak hanya berkembang dalam kualitas pembelajaran,
                            sekolah juga mencatat berbagai prestasi membanggakan
                            dari guru maupun peserta didik, mulai dari
                            penghargaan kepala sekolah dan guru berprestasi
                            tingkat Kabupaten Bandung hingga prestasi siswa di
                            bidang futsal, angklung, drumband, tahfizh, seni, dan
                            budaya di tingkat kabupaten, provinsi, hingga
                            nasional.
                        </BodyText>

                        <BodyText>
                            Hari ini, KOBER & TK IT Zaid bin Tsabit terus
                            berkomitmen menjadi lembaga pendidikan anak usia dini
                            berbasis Islam terpadu yang membentuk generasi
                            Qur’ani, sehat jasmani dan rohani, kreatif, mandiri,
                            tangguh, berkarakter, serta berakhlakul karimah.
                        </BodyText>
                    </div>

                    <div className="overflow-hidden rounded-2xl bg-slate-200 shadow-lg">
                        <Image
                            src="/modules/raw/trophy.webp"
                            alt="Koleksi prestasi sekolah"
                            width={6000}
                            height={4000}
                            sizes="(min-width: 1024px) 50vw, 100vw"
                            className="h-[300px] w-full object-cover sm:h-[380px] lg:h-[430px]"
                        />
                    </div>
                </div>
            </PageSection>
        </section>
    );
}
