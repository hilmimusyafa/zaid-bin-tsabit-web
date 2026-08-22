-- Tabel users
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    hashed_password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel settings
CREATE TABLE settings (
    code VARCHAR(100) PRIMARY KEY,
    link TEXT
);

-- Nilai awal settings. Tidak menimpa nilai yang sudah tersimpan.
INSERT INTO settings (code, link)
VALUES
    ('GDRIVE_LINK', ''),
    ('LINK_BROSUR', ''),
    ('LINK_PENDAFTARAN', ''),
    ('SCRIPT_GALLERY', '')
ON CONFLICT (code) DO NOTHING;

-- Tabel berita
CREATE TABLE berita (
    id SERIAL PRIMARY KEY,
    judul VARCHAR(255) NOT NULL,
    slug VARCHAR(300) NOT NULL UNIQUE,
    cover_image_link TEXT,
    markdown_content TEXT NOT NULL,  
    published_at TIMESTAMP NULL,
    uploaded_by VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Fungsi dan trigger untuk meng-update updated_at secara otomatis
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_berita_updated_at
BEFORE UPDATE ON berita
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
