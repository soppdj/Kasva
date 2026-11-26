import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Kasva — Catat Keuangan Semudah Chat Langsung dari Telegram",
  description: "Aplikasi manajemen keuangan pribadi pintar terintegrasi Telegram Bot dan AI Financial Advisor Gemini.",
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0A0F1E] text-slate-100 min-h-screen selection:bg-electric-500 selection:text-white antialiased font-sans">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
