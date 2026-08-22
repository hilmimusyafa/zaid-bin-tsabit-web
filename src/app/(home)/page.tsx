import BeritaHomeSection from "./_components/home/berita-home-section";
import HomeClientContent from "./_components/home/home-client-content";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <HomeClientContent
      beritaSection={<BeritaHomeSection />}
    />
  );
}
