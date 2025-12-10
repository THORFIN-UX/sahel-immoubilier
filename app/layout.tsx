import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/LanguageContext";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

const poppins = Poppins({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--font-poppins",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Sahel Immobilier | Agence Immobilière à Agadir",
    description: "Location journalière et vente de biens immobiliers à Agadir. Appartements meublés de luxe et opportunités d'investissement.",
    keywords: "immobilier Agadir, location appartement Agadir, achat maison Agadir, real estate Morocco",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr" className="scroll-smooth">
            <body className={`${inter.variable} ${poppins.variable} font-sans bg-accent/20 text-neutral-dark antialiased`}>
                <LanguageProvider>
                    {children}
                </LanguageProvider>
            </body>
        </html>
    );
}
