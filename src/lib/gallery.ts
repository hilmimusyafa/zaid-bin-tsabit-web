import { getGaleriSettings } from "../actions/settings";
import { GalleryResponse, GalleryYear } from "../types/gallery";

export async function getGallery(): Promise<GalleryYear[]> {
  const { scriptGallery: API_URL } = await getGaleriSettings();

  if (!API_URL) {
    console.warn("SCRIPT_GALLERY API URL is not set in settings.");
    return [];
  }

  try {
    const res = await fetch(API_URL, {
      next: {
        revalidate: 300 // Cache for 5 minutes
      }
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch gallery: ${res.statusText}`);
    }

    const data: GalleryResponse = await res.json();
    
    if (!data.success) {
      console.error("Gallery API error:", data.message);
      return [];
    }

    return data.data;
  } catch (error) {
    console.error("Error in getGallery:", error);
    return [];
  }
}
