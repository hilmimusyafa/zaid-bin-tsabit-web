import { Suspense, useEffect, useState } from "react";
import {
    Navigate,
    Outlet,
    Route,
    Routes,
    useLocation,
    useNavigationType,
} from "react-router-dom";
import { Navbar } from "./components/navbar/navbar";
import { Footer } from "./components/footer/footer";
import { getLinkSettings, checkSession, LINKS_UPDATED_EVENT } from "./lib/api";
import type { LinkSettings } from "./lib/api";
import { useDocumentMeta } from "./hooks/useDocumentMeta";
import { DEFAULT_META, routeMeta } from "./lib/metadata";
import { adminPageRoutes, isKnownRoute, pageRoutes, redirectRoutes } from "./routes";
import NotFoundPage from "./pages/NotFoundPage";

// Navigasi baru dimulai dari atas halaman (seperti Next.js); back/forward
// mengikuti restore scroll milik browser.
function ScrollToTop() {
    const { pathname } = useLocation();
    const navigationType = useNavigationType();

    useEffect(() => {
        if (navigationType === "POP") return;

        // `html { scroll-behavior: smooth }` membuat scrollTo menjadi animasi;
        // navigasi halaman harus langsung.
        const html = document.documentElement;
        const previous = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";
        window.scrollTo(0, 0);
        html.style.scrollBehavior = previous;
    }, [pathname, navigationType]);

    return null;
}

// Pengganti src/middleware.ts: halaman /admin/* hanya untuk sesi yang valid.
function AdminGuard() {
    const [status, setStatus] = useState<"checking" | "allowed" | "denied">("checking");

    useEffect(() => {
        let isMounted = true;

        checkSession().then((session) => {
            if (isMounted) setStatus(session ? "allowed" : "denied");
        });

        return () => {
            isMounted = false;
        };
    }, []);

    if (status === "denied") return <Navigate to="/auth/login" replace />;
    if (status === "checking") return null;
    return <Outlet />;
}

function App() {
    const location = useLocation();
    const [links, setLinks] = useState<LinkSettings>({ linkBrosur: "", linkPendaftaran: "" });

    useEffect(() => {
        let isMounted = true;

        const loadLinks = async () => {
            const settings = await getLinkSettings();
            if (isMounted) setLinks(settings);
        };
        loadLinks();

        // Pengganti revalidatePath('/admin/link'): muat ulang setelah admin menyimpan.
        window.addEventListener(LINKS_UPDATED_EVENT, loadLinks);

        return () => {
            isMounted = false;
            window.removeEventListener(LINKS_UPDATED_EVENT, loadLinks);
        };
    }, []);

    const pathname = location.pathname.replace(/\/+$/, "") || "/";

    // Detail berita mengatur judulnya sendiri; rute tak dikenal diatur halaman 404.
    const ownsTitle = pathname.startsWith("/kabar/berita/") || !isKnownRoute(pathname);
    useDocumentMeta(ownsTitle ? undefined : (routeMeta[pathname] ?? DEFAULT_META));

    return (
        <>
            <Navbar linkPendaftaran={links.linkPendaftaran || "#"} />
            <main className="pt-[104px] sm:pt-[112px]">
                <ScrollToTop />
                <Suspense fallback={null}>
                    <Routes>
                        {Object.entries(redirectRoutes).map(([from, to]) => (
                            <Route key={from} path={from} element={<Navigate to={to} replace />} />
                        ))}

                        {pageRoutes.map((route) => (
                            <Route key={route.path} path={route.path} element={<route.Component />} />
                        ))}

                        <Route path="/admin" element={<AdminGuard />}>
                            <Route index element={<Navigate to="/admin/link" replace />} />
                            {adminPageRoutes.map((route) => (
                                <Route
                                    key={route.path}
                                    path={route.path.slice("/admin/".length)}
                                    element={<route.Component />}
                                />
                            ))}
                            <Route path="*" element={<NotFoundPage />} />
                        </Route>

                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </Suspense>
            </main>
            <Footer linkBrosur={links.linkBrosur} linkPendaftaran={links.linkPendaftaran} />
        </>
    );
}

export default App;
