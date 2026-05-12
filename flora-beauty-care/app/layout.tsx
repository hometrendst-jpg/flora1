import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FLORA BEAUTY CARE | Luxury Beauty Parlour & Bridal Makeup",
  description:
    "Experience luxury beauty treatments at FLORA BEAUTY CARE. Premium bridal makeup, skincare, hair styling, and spa services. Book your transformation today.",
  keywords: [
    "beauty parlour",
    "bridal makeup",
    "luxury salon",
    "skincare",
    "hair styling",
    "spa",
    "FLORA BEAUTY CARE",
  ],
  openGraph: {
    title: "FLORA BEAUTY CARE | Luxury Beauty Parlour",
    description: "Premium bridal makeup & beauty services",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${cormorant.variable}`}>
      <body className="bg-flora-black text-flora-cream font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
