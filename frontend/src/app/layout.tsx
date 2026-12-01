import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/AppShell";
import "./globals.css";
import { Providers } from "./providers";

const sg = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sg",
  display: "block",
});

const jb = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jb",
  display: "block",
});

export const viewport: Viewport = {
  themeColor: "#000000",
};

export const metadata: Metadata = {
  title: {
    default: "Threatory — Web Security & Privacy Analysis",
    template: "%s | Threatory",
  },
  description:
    "Deterministic, evidence-backed security analysis for URLs, personal privacy exposure, and website security configuration.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Threatory — Web Security & Privacy Analysis",
    description:
      "Deterministic, evidence-backed security analysis for URLs, personal privacy exposure, and website security configuration.",
    type: "website",
  },
};

export interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${sg.variable} ${jb.variable}`}>
      <body className="bg-black font-sg text-ink antialiased">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
