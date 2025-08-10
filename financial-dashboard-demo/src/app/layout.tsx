import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Spinflux Finance",
  description:
    "CFO dashboard for Spinflux Labs — digital fidget spinners for AI agents",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-full bg-[radial-gradient(1000px_600px_at_10%_0%,rgba(147,197,253,0.15),transparent_60%),radial-gradient(1000px_600px_at_90%_0%,rgba(244,114,182,0.12),transparent_60%)]`}
      >
        {children}
      </body>
    </html>
  );
}
