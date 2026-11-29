import { getGaleriSettings } from './settings';
import type { GalleryResponse, GalleryYear } from '../../src/types/gallery';

// Cache in-memory 5 menit — pengganti `next: { revalidate: 300 }`
const CACHE_TTL_MS = 5 * 60 * 1000;
let cache: { data: GalleryYear[]; fetchedAt: number } | null = null;

export function invalidateGalleryCache(): void {
    cache = null;
}

export async function getGallery(): Promise<GalleryYear[]> {
  const { scriptGallery: API_URL } = await getGaleriSettings();

  if (!API_URL) {
    console.warn("SCRIPT_GALLERY API URL is not set in settings.");
    return [];
  }

  if (cache && Date.now() - cache.fetchedAt < CACHE_TTL_MS) {
    return cache.data;
  }

  try {
    const res = await fetch(API_URL);

    if (!res.ok) {
      throw new Error(`Failed to fetch gallery: ${res.statusText}`);
    }

    const data: GalleryResponse = await res.json();

    if (!data.success) {
      console.error("Gallery API error:", data.message);
      return [];
    }

    cache = { data: data.data, fetchedAt: Date.now() };
    return data.data;
  } catch (error) {
    console.error("Error in getGallery:", error);
    return [];
  }
}
