import { Link as RouterLink } from "react-router-dom";
import type { AnchorHTMLAttributes, FocusEventHandler, MouseEventHandler } from "react";
import { prefetchPage } from "../../routes";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
}

/**
 * `Link` dengan API `href` seperti sebelumnya (next/link).
 * Rute internal memakai react-router; URL eksternal dan "#" menjadi <a> biasa.
 */
export function Link({ href, onMouseEnter, onFocus, ...props }: LinkProps) {
    if (!href.startsWith("/")) {
        return <a href={href} onMouseEnter={onMouseEnter} onFocus={onFocus} {...props} />;
    }

    // Muat chunk halaman tujuan saat hover/fokus, seperti prefetch <Link> Next.js.
    const handleMouseEnter: MouseEventHandler<HTMLAnchorElement> = (event) => {
        prefetchPage(href);
        onMouseEnter?.(event);
    };
    const handleFocus: FocusEventHandler<HTMLAnchorElement> = (event) => {
        prefetchPage(href);
        onFocus?.(event);
    };

    return (
        <RouterLink
            to={href}
            onMouseEnter={handleMouseEnter}
            onFocus={handleFocus}
            {...props}
        />
    );
}

export default Link;
