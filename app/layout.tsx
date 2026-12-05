
import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "Sumatra Gold Cinnamon — Premium Grade AA Cinnamon Sticks",
  description:
    "Discover Indonesian cinnamon from Sumatra. Explore cinnamon products, specifications, and business inquiries with Sumatra Gold Cinnamon.",
  verification: {
    google: "lbnYKoUVQWoyL2y9VqZ5s3lxdaBIYn3gIeNHFtEEUxU",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-cream text-ink font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
