/**
 * Simple Markdown-to-HTML parser.
 * Supports: headings, bold, italic, links, unordered/ordered lists, paragraphs, line breaks, images.
 * No external dependencies required.
 */

function escapeHtml(text: string): string {
    return text
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}

function parseInline(text: string): string {
    let result = escapeHtml(text);

    // Images: ![alt](url)
    result = result.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" class="rounded-lg my-4 max-w-full" />');

    // Links: [text](url)
    result = result.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-blue-600 underline hover:text-blue-800" target="_blank" rel="noopener noreferrer">$1</a>');

    // Bold + Italic: ***text*** or ___text___
    result = result.replace(/\*{3}(.+?)\*{3}/g, '<strong><em>$1</em></strong>');
    result = result.replace(/_{3}(.+?)_{3}/g, '<strong><em>$1</em></strong>');

    // Bold: **text** or __text__
    result = result.replace(/\*{2}(.+?)\*{2}/g, '<strong>$1</strong>');
    result = result.replace(/_{2}(.+?)_{2}/g, '<strong>$1</strong>');

    // Italic: *text* or _text_
    result = result.replace(/\*(.+?)\*/g, '<em>$1</em>');
    result = result.replace(/_(.+?)_/g, '<em>$1</em>');

    return result;
}

export function markdownToHtml(markdown: string): string {
    const lines = markdown.split('\n');
    const htmlParts: string[] = [];
    let inList: 'ul' | 'ol' | null = null;
    let paragraphBuffer: string[] = [];

    function flushParagraph() {
        if (paragraphBuffer.length > 0) {
            const text = paragraphBuffer.join('<br />');
            htmlParts.push(`<p class="mb-4 leading-7">${parseInline(text)}</p>`);
            paragraphBuffer = [];
        }
    }

    function closeList() {
        if (inList) {
            htmlParts.push(inList === 'ul' ? '</ul>' : '</ol>');
            inList = null;
        }
    }

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();

        // Empty line — flush paragraph and close list
        if (trimmed === '') {
            flushParagraph();
            closeList();
            continue;
        }

        // Headings: # ## ### #### ##### ######
        const headingMatch = trimmed.match(/^(#{1,6})\s+(.+)$/);
        if (headingMatch) {
            flushParagraph();
            closeList();
            const level = headingMatch[1].length;
            const text = parseInline(headingMatch[2]);
            const sizes: Record<number, string> = {
                1: 'text-3xl font-bold mt-8 mb-4',
                2: 'text-2xl font-bold mt-6 mb-3',
                3: 'text-xl font-bold mt-5 mb-2',
                4: 'text-lg font-semibold mt-4 mb-2',
                5: 'text-base font-semibold mt-3 mb-1',
                6: 'text-sm font-semibold mt-2 mb-1',
            };
            htmlParts.push(`<h${level} class="${sizes[level]}">${text}</h${level}>`);
            continue;
        }

        // Unordered list: - item or * item
        const ulMatch = trimmed.match(/^[-*]\s+(.+)$/);
        if (ulMatch) {
            flushParagraph();
            if (inList !== 'ul') {
                closeList();
                htmlParts.push('<ul class="list-disc list-inside mb-4 space-y-1">');
                inList = 'ul';
            }
            htmlParts.push(`<li class="leading-7">${parseInline(ulMatch[1])}</li>`);
            continue;
        }

        // Ordered list: 1. item
        const olMatch = trimmed.match(/^\d+\.\s+(.+)$/);
        if (olMatch) {
            flushParagraph();
            if (inList !== 'ol') {
                closeList();
                htmlParts.push('<ol class="list-decimal list-inside mb-4 space-y-1">');
                inList = 'ol';
            }
            htmlParts.push(`<li class="leading-7">${parseInline(olMatch[1])}</li>`);
            continue;
        }

        // Horizontal rule: --- or ***
        if (/^[-*_]{3,}$/.test(trimmed)) {
            flushParagraph();
            closeList();
            htmlParts.push('<hr class="my-6 border-gray-200" />');
            continue;
        }

        // Regular text — add to paragraph buffer
        closeList();
        paragraphBuffer.push(trimmed);
    }

    // Flush remaining
    flushParagraph();
    closeList();

    return htmlParts.join('\n');
}
