import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LensCraft Studio | Professional Photography & Visual Storytelling",
  description:
    "Award-winning photographer specializing in corporate, wedding, documentary, and event photography. Every frame tells a story.",
  keywords: [
    "photographer",
    "photography portfolio",
    "wedding photography",
    "corporate photography",
    "documentary",
    "event photography",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          {children}
          {/* Cinematic grain overlay */}
          <div className="grain-overlay" aria-hidden="true" />
        </ThemeProvider>
      </body>
    </html>
  );
}
