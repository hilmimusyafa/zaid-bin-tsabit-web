export interface Photo {
  id: string;
  name: string;
  mimeType: string;
  createdAt: string;
  imageUrl: string;
}

export interface GalleryYear {
  year: string;
  totalPhotos: number;
  photos: Photo[];
}

export interface GalleryResponse {
  success: boolean;
  data: GalleryYear[];
  message?: string;
}
