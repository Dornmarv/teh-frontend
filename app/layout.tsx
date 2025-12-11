import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";

// Configure fonts with CSS variables
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair", // Matches the CSS variable in globals.css
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter", // Matches the CSS variable in globals.css
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Elizabeth Home | Dignified Aging Services in Nigeria",
  description: "Redefining the experience of aging in Africa. Expert care for older adults, caregivers, and organizations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      {/* We pass the font variables into the body class.
        Tailwind v4 picks these up via the @theme definition.
      */}
      <body className={`${playfair.variable} ${inter.variable} font-sans`}>
        <Navbar />
        <main className="min-h-screen pt-24">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}