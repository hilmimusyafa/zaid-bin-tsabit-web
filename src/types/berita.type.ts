export interface BeritaItem {
    id: number;
    judul: string;
    slug: string;
    cover_image_link: string | null;
    markdown_content: string;
    published_at: Date | null;
    uploaded_by: string;
    created_at: Date;
    updated_at: Date;
}