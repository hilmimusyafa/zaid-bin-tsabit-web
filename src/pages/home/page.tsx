import { preload } from "react-dom";

// Mulai unduh gambar LCP sebelum React selesai mount.
preload("/modules/primary/hero.webp", { as: "image", fetchPriority: "high" });

import BeritaHomeSection from "./_components/home/berita-home-section";
import HomeClientContent from "./_components/home/home-client-content";

export default function Home() {
  return (
    <HomeClientContent
      beritaSection={<BeritaHomeSection />}
    />
  );
}
