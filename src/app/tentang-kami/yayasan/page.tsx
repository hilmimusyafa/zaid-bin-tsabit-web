import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";

export const metadata: Metadata = {
  title: "Tentang Kami | TK & Kober Zaid Bin Tsabit Bandung",
  description:
    "Profil, sejarah, dan legalitas KOBER & TK IT Zaid Bin Tsabit, lembaga pendidikan anak usia dini berbasis Islam terpadu di Bojongsoang, Kabupaten Bandung.",
};

const legalities = [
  "IO TK : 421/404-Disdik/2018",
  "NPSN TK : 20256189",
  "IO KOBER : 421/1781-disDIK/2017",
  "NPSN KOBER : 69873333",
];

function SectionContainer({
  children,
  className = "",
  id,
}: Readonly<{
  children: ReactNode;
  className?: string;
  id?: string;
}>) {
  return (
    <section id={id} className={`px-6 md:px-12 lg:px-24 xl:px-36 ${className}`}>
      <div>{children}</div>
    </section>
  );
}

function BodyText({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <p className="text-justify text-sm leading-7 text-slate-950 md:text-[15px]">
      {children}
    </p>
  );
}

export default function TentangKamiPage() {
  return (
    <section className="w-full overflow-hidden bg-[var(--background)] font-sans">
      <div className="relative flex min-h-[230px] items-end bg-neutral-300 px-6 pb-9 md:min-h-[270px] md:px-16 md:pb-11 lg:px-24 xl:px-36">
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-200 via-neutral-400 to-black/85" />
        <div className="relative z-10 mx-auto w-full">
          <h1 className="text-3xl font-bold text-white md:text-4xl">
            Tentang Kami
          </h1>
        </div>
      </div>

      <SubNavbar section="tentang-kami" ariaLabel="Navigasi Tentang Kami" />

      <SectionContainer
        id="yayasan"
        className="bg-[var(--background)] py-16 md:py-24"
      >
        <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
          Tentang Yayasan
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          <BodyText>
            KOBER & TK IT Zaid Bin Tsabit merupakan lembaga Pendidikan Anak
            Usia Dini berbasis Islam terpadu yang berlokasi di Komplek Griya
            Bandung Asri 2 Blok D3 No. 14, Desa Cipagalo, Kecamatan
            Bojongsoang, Kabupaten Bandung. Layanan pendidikan tersedia untuk
            program KOBER, TK Kelompok A, dan TK Kelompok B.
          </BodyText>

          <BodyText>
            Sebagai sekolah Islam terpadu, KOBER & TK IT Zaid Bin Tsabit
            menghadirkan pembelajaran yang berkualitas, menyenangkan,
            kontekstual, dan berlandaskan nilai-nilai Islam. Proses belajar
            dirancang untuk membentuk generasi Qur&apos;ani yang sehat jasmani
            dan rohani, kreatif, mandiri, tangguh, berkarakter, serta
            berakhlakul karimah.
          </BodyText>
        </div>
      </SectionContainer>

      <div className="h-36 bg-neutral-200 md:h-52" />
              
      <section className="relative bg-[var(--foreground)] px-6 text-white md:px-16 lg:px-24 xl:px-36">
        <div className="absolute inset-x-0 bottom-0 h-16 bg-[var(--accent)] md:h-20" />
        <div className="relative mx-auto grid items-start gap-10 py-12 md:grid-cols-[1fr_1.05fr] md:gap-16 md:py-14">
          <p className="max-w-2xl text-justify text-sm leading-7 text-white md:text-[15px]">
            Kurikulum mengacu pada semangat Merdeka Belajar dan pendekatan
            pembelajaran mendalam melalui pengalaman yang joyful, mindful, dan
            meaningful. Anak belajar melalui bermain, eksplorasi, proyek
            sederhana, pembiasaan ibadah, penguatan karakter Islami, serta
            pengenalan budaya lokal Sunda dan lingkungan sekitar.
          </p>

          <div
            aria-hidden="true"
            className="min-h-[250px] rounded-lg bg-neutral-200 md:min-h-[300px]"
          />
        </div>
      </section>

      <SectionContainer className="bg-[var(--background)] py-16 md:py-24">
        <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
          Sejarah Yayasan
        </h2>
        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-16">
          <BodyText>
            Berawal dari semangat menghadirkan pendidikan Islam yang
            berkualitas sejak usia dini, KOBER & TK IT Zaid Bin Tsabit
            didirikan pada tahun 2006 di bawah naungan Yayasan Pendidikan dan
            Sosial Zaid Bin Tsabit. Sekolah hadir sebagai ruang tumbuh yang
            aman, hangat, dan bermakna bagi anak-anak pada masa emas
            perkembangannya.
          </BodyText>

          <BodyText>
            Sejak awal berdiri, sekolah tidak hanya mengenalkan pendidikan
            akademik dasar, tetapi juga menanamkan nilai Islam, pembentukan
            karakter, kecintaan kepada Al-Qur&apos;an, dan kebiasaan baik.
            Jumlah peserta didik berkembang dari sekitar 60 anak pada tahun
            pertama hingga lebih dari 160 anak pada periode 2023-2025 sebagai
            bentuk kepercayaan masyarakat.
          </BodyText>
        </div>
      </SectionContainer>

      <section className="bg-neutral-200 px-6 py-20 md:px-16 md:py-28 lg:px-24 xl:px-36">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-12">
          <div
            aria-hidden="true"
            className="hidden min-h-[330px] rounded-br-lg bg-neutral-200 md:block"
          />
          <div className="bg-white p-8 md:p-10 lg:p-12">
            <BodyText>
              Sekolah terus memperkuat kualitas layanan melalui pengembangan
              Kurikulum Satuan Pendidikan, pembelajaran berbasis sentra,
              penguatan tahsin dan tahfizh, budaya lokal Sunda, serta
              kolaborasi aktif bersama orang tua dan masyarakat. Akreditasi A
              menjadi salah satu bentuk pengakuan terhadap mutu layanan
              pendidikan yang diberikan.
            </BodyText>
          </div>
        </div>
      </section>

      <SectionContainer className="bg-[var(--background)] py-16 md:py-24">
        <h2 className="text-2xl font-bold text-[var(--foreground)] md:text-3xl">
          Legalitas dan Perizinan
        </h2>
        <div className="mt-10 grid items-center gap-10 md:grid-cols-[1fr_1.05fr] md:gap-16">
          <div>
            <BodyText>
              Yayasan Pendidikan dan Sosial Zaid Bin Tsabit telah memiliki izin
              operasional resmi sebagai lembaga pendidikan anak usia dini, di
              antaranya:
            </BodyText>

            <ul className="mt-7 list-disc space-y-1 pl-5 text-sm leading-7 text-slate-950 md:text-[15px]">
              {legalities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="mt-7">
              <BodyText>
                Legalitas ini menjadi bentuk komitmen yayasan dalam
                menyelenggarakan pendidikan yang profesional, terpercaya, dan
                sesuai dengan standar pendidikan yang berlaku.
              </BodyText>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="min-h-[260px] rounded-lg bg-neutral-200 md:min-h-[300px]"
          />
        </div>
      </SectionContainer>
    </section>
  );
}
