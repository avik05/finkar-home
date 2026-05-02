import type { Metadata } from "next";
import { Outfit, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

import GlobalAtmosphere from "@/components/core/GlobalAtmosphere";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const hindiFont = Noto_Sans_Devanagari({
  weight: ["400", "700", "900"],
  subsets: ["devanagari"],
  variable: "--font-hindi",
});

export const metadata: Metadata = {
  title: "Finkar | The Future of Personal Finance",
  description: "Enter the Finkar ecosystem. A high-tech portal for precision finance dashboard, real-time news, and strategy-based games.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} ${hindiFont.variable} font-sans antialiased bg-[#030303] text-white selection:bg-[#00F2FF]/30`}>
        <GlobalAtmosphere />
        <main>{children}</main>
      </body>
    </html>
  );
}
