import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Onest } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { ScrollEffects } from "@/components/ui/ScrollEffects";
import { siteConfig } from "@/lib/site";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
});

const onest = Onest({
  variable: "--font-onest",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s | Rahmat Hidayat",
  },
  description: siteConfig.description,
  applicationName: "Rahmat Hidayat Portfolio",
  authors: [{ name: "Rahmat Hidayat" }],
  creator: "Rahmat Hidayat",
  keywords: [
    "Rahmat Hidayat",
    "Software Developer",
    "Junior .NET Developer",
    "Backend Developer",
    "Full-Stack Developer",
    "ASP.NET Core",
    "C#",
    "SQL Server",
    "React",
    "Next.js",
    "Portfolio",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Rahmat Hidayat",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: "Rahmat Hidayat — Software Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#eef3f4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${onest.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-paper text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <MotionProvider>
          <ScrollEffects />
          <Navbar />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
