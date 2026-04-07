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
  title: "Serafines Consult | Vermarktung von Wohn- und Gewerbeimmobilien",
  description:
    "Serafines Consult – Ihr inhabergeführtes Immobilienbüro in Grünwald. Professionelle Vermarktung von Wohn- und Gewerbeimmobilien durch Dr. Bettina Serafin.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
