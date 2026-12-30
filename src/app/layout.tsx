import type { Metadata } from "next";
import { Inter, Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { getSiteSettings } from "@/lib/db";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { CinematicLoader } from "@/components/ui/CinematicLoader";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PageTransition } from "@/components/ui/PageTransition";
import { WhatsAppFloatingButton } from "@/components/ui/WhatsAppFloatingButton";

const spaceGrotesk = Space_Grotesk({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const inter = Inter({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = getSiteSettings();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: settings.seoTitle,
      template: `%s | ${settings.agencyName}`,
    },
    description: settings.seoDescription,
    keywords: [
      "WEBTEAMSERVICES",
      "Web Development Company in Ongole",
      "Software Development Company in Ongole",
      "Mobile App Development Company",
      "E-Commerce Development",
      "SEO Services in Ongole",
      "Digital Marketing Agency Andhra Pradesh",
      "3D Website Development India",
    ],
    alternates: {
      canonical: baseUrl,
    },
    openGraph: {
      title: settings.seoTitle,
      description: settings.seoDescription,
      type: "website",
      siteName: settings.agencyName,
      url: baseUrl,
      images: [settings.ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: settings.seoTitle,
      description: settings.seoDescription,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSiteSettings();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[#080808] text-white antialiased selection:bg-[#FF5100] selection:text-white">
        <SmoothScrollProvider>
          <CinematicLoader agencyName={settings.agencyName} />
          <CustomCursor />
          <Navbar settings={settings} />
          <PageTransition>
            <main className="min-h-screen">{children}</main>
          </PageTransition>
          <Footer settings={settings} />
          <WhatsAppFloatingButton settings={settings} />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
