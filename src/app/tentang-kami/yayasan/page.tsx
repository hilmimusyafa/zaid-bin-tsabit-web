import type { Metadata } from "next";
import type { ReactNode } from "react";
import SubNavbar from "../../../components/subnavbar/subnavbar";

export const metadata: Metadata = {
  title: "Tentang Kami | TK & Kober Zaid Bin Tsabit Bandung",
  description:
    "Profil Yayasan Pendidikan dan Sosial Zaid Bin Tsabit Bandung, sejarah, dan legalitas lembaga pendidikan anak usia dini berbasis Islam.",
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
            Yayasan Pendidikan dan Sosial Zaid Bin Tsabit merupakan lembaga
            pendidikan anak usia dini berbasis Islam yang berfokus pada
            pembentukan generasi Qur&apos;ani sejak dini. Berdiri sejak tahun
            2006, yayasan ini menyediakan layanan pendidikan berupa Daycare,
            Kelompok Bermain (KOBER), dan Taman Kanak-Kanak Islam Terpadu (TK
            IT) yang mengintegrasikan pendidikan agama Islam, pengembangan
            karakter, serta stimulasi tumbuh kembang anak secara holistik.
          </BodyText>

          <BodyText>
            Dalam proses pembelajarannya, Yayasan Zaid Bin Tsabit
            mengedepankan pendekatan pendidikan yang menyenangkan, bermakna,
            dan sesuai dengan tahap perkembangan anak. Kurikulum yang
            diterapkan memadukan Kurikulum Merdeka berbasis Project Based
            Learning (PBL) dengan Kurikulum Khas Zaid yang menanamkan nilai
            keislaman melalui tahsin, tahfidz, akhlak, fiqih, doa harian, serta
            pembiasaan ibadah sejak dini.
          </BodyText>
        </div>
      </SectionContainer>

      <div className="h-36 bg-neutral-200 md:h-52" />
              
      <section className="relative bg-[var(--foreground)] px-6 text-white md:px-16 lg:px-24 xl:px-36">
        <div className="absolute inset-x-0 bottom-0 h-16 bg-[var(--accent)] md:h-20" />
        <div className="relative mx-auto grid items-start gap-10 py-12 md:grid-cols-[1fr_1.05fr] md:gap-16 md:py-14">
          <p className="max-w-2xl text-justify text-sm leading-7 text-white md:text-[15px]">
            Didukung oleh tenaga pendidik profesional berlatar belakang
            Pendidikan Anak Usia Dini (PAUD) dan Pendidikan Agama Islam (PAI),
            Yayasan Zaid Bin Tsabit terus berkomitmen menghadirkan lingkungan
            belajar yang aman, nyaman, kreatif, dan Islami untuk mendukung
            perkembangan anak secara optimal.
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
            Yayasan Pendidikan dan Sosial Zaid Bin Tsabit didirikan pada tahun
            2006 oleh Ummi Yanti Kusmiran, S.Pd. AUD., M.Pd. Berawal dari
            kepedulian terhadap pentingnya pendidikan Islam sejak usia dini,
            yayasan ini hadir sebagai wadah pendidikan yang tidak hanya
            berorientasi pada kemampuan akademik anak, tetapi juga pembentukan
            karakter, akhlak, dan kecintaan terhadap Al-Qur&apos;an.
          </BodyText>

          <BodyText>
            Seiring berjalannya waktu, antusiasme masyarakat terhadap
            keberadaan Yayasan Zaid Bin Tsabit terus meningkat. Hal ini
            terlihat dari tingginya partisipasi orang tua yang mempercayakan
            pendidikan putra-putrinya kepada yayasan setiap tahunnya. Dengan
            pendekatan pembelajaran yang menyenangkan dan berbasis nilai
            Islami, Zaid Bin Tsabit berhasil menjadi salah satu lembaga PAUD
            yang berkembang dan dipercaya masyarakat.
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
              Dalam perjalanannya, yayasan terus melakukan pengembangan baik
              dari sisi kurikulum, fasilitas, maupun kualitas tenaga pendidik.
              Berbagai kegiatan unggulan seperti One Day One Ayat, Project
              Based Learning, outing class, cooking day, market day, hingga
              beragam ekstrakurikuler menjadi bagian dari proses pembentukan
              generasi yang kreatif, religius, aktif, tangguh, inovatif, dan
              fokus sesuai dengan nilai KREATIF yang diusung yayasan.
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
