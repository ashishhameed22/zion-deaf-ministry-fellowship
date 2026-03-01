import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/providers/LanguageProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ZDMF (Zion Deaf Ministry Fellowship) Church",
  description:
    "Welcome to ZDMF Church – a community worshipping together in Spirit and truth.",
  openGraph: {
    title: "ZDMF (Zion Deaf Ministry Fellowship) Church",
    description:
      "Welcome to ZDMF Church – a community worshipping together in Spirit and truth.",
    url: "https://zdmf.example",
    siteName: "ZDMF Church",
    type: "website",
  },
  metadataBase: new URL("https://zdmf.example"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LanguageProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
