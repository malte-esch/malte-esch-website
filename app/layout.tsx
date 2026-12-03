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
  metadataBase: new URL("https://malte-esch.de"),
  title: {
    default: "Malte Esch",
    template: "%s - Malte Esch",
  },
  description: "Dual Study Student @ SAP",
  openGraph: {
    title: "Malte Esch",
    description: "Dual Study Student @ SAP",
    url: "https://malte-esch.de",
    siteName: "Malte Esch",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
