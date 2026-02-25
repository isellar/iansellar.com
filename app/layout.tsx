import type { Metadata } from "next";
import { ReactNode } from "react";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Ian Sellar | Senior Software Engineer",
    template: "%s | Ian Sellar",
  },
  description:
    "Senior Software Engineer specializing in engineering leadership, system architecture, and team management. Explore my resume, projects, and experience.",
  keywords: [
    "Software Engineer",
    "Engineering Leadership",
    "React",
    "TypeScript",
    "System Architecture",
  ],
  authors: [{ name: "Ian Sellar" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://iansellar.com",
    siteName: "Ian Sellar",
    title: "Ian Sellar | Senior Software Engineer",
    description:
      "Senior Software Engineer specializing in engineering leadership, system architecture, and team management.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ian Sellar | Senior Software Engineer",
    description:
      "Senior Software Engineer specializing in engineering leadership, system architecture, and team management.",
  },
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        <div className="flex min-h-screen flex-col">
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
