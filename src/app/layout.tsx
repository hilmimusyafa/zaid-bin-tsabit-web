import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/navbar/navbar";
import { Footer } from "../components/footer/footer";
import { getLinkSettings } from "../actions/settings";

const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "700"], 
    variable: "--font-dm-sans",    
    display: "swap",             
});

export const metadata: Metadata = {
    title: "TK & Kober Zaid Bin Tsabit Bandung",
    description: "TK & Kober Zaid Bin Tsabit Bandung adalah lembaga pendidikan anak usia dini yang berkomitmen untuk memberikan pendidikan berkualitas dan lingkungan yang aman bagi anak-anak. Kami menyediakan program pembelajaran yang menyenangkan dan interaktif untuk membantu perkembangan anak secara optimal.",
};

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const { linkPendaftaran } = await getLinkSettings();

    return (
        <html lang="en">
            <body className={`${dmSans.variable} ${dmSans.className} min-h-screen antialiased`}>
                <Navbar linkPendaftaran={linkPendaftaran || '#'} />
                <main
                    className="sm:pt-[112px]"
                >
                    {children}
                </main>
                <Footer />
            </body>
        </html>
    );
}
