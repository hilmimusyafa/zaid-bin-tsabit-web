import { useEffect } from "react";
import { SITE_DESCRIPTION } from "../lib/metadata";

function setMetaTag(name: string, content: string) {
    let tag = document.head.querySelector<HTMLMetaElement>(`meta[name="${name}"]`);
    if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
    }
    tag.setAttribute("content", content);
}

/**
 * Mengatur <title> dan meta description halaman — pengganti `export const metadata`
 * pada Next.js. `undefined` berarti title tidak diubah.
 */
export function useDocumentMeta(meta?: { title: string; description?: string }) {
    const title = meta?.title;
    const description = meta?.description;

    useEffect(() => {
        if (title === undefined) return;
        document.title = title;
        setMetaTag("description", description ?? SITE_DESCRIPTION);
    }, [title, description]);
}
