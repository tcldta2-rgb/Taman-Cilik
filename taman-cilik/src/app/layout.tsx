import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AudioProvider } from "@/context/AudioContext";
import { ProgressProvider } from "@/context/ProgressContext";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  title: "Taman Cilik — Belajar & Bermain Bersama Kiki",
  description:
    "Aplikasi edukasi interaktif Bahasa Indonesia untuk anak usia 3 tahun: berhitung, huruf, bentuk, warna, logika, pola, motorik halus, dan emosi.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#FFFDF7",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="manifest" href={`${basePath}/manifest.webmanifest`} />
      </head>
      <body
        className="min-h-screen bg-[#FFFDF7] text-[#2D3142] antialiased"
        style={{ fontFamily: "var(--font-nunito)" }}
      >
        <AudioProvider>
          <ProgressProvider>{children}</ProgressProvider>
        </AudioProvider>
      </body>
    </html>
  );
}
