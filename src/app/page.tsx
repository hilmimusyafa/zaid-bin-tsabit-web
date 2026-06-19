import HomeClientContent from "../components/home/home-client-content";
import BeritaHomeSection from "../components/berita-home/berita-home-section";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <HomeClientContent
      beritaSection={<BeritaHomeSection />}
    />
  );
}
