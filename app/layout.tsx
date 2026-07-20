import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GtmScript from "@/components/tracking/GtmScript";
import GtmNoScript from "@/components/tracking/GtmNoScript";
import Ga4Script from "@/components/tracking/Ga4Script";
import { getSiteConfig } from "@/lib/data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { isPaid, site_name } = getSiteConfig();
  return {
    title: {
      default: `${site_name} — Klinik Perawatan Wajah & Kulit, Sleman Yogyakarta`,
      template: `%s · ${site_name}`,
    },
    description:
      "Klinik Radia Aesthetic — perawatan wajah dan kulit non-bedah berbasis konsultasi personal di Gejayan, Sleman. Facial, chemical peel ringan, acne & glow treatment.",
    robots: {
      index: isPaid,
      follow: isPaid,
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const config = getSiteConfig();

  return (
    <html lang="id" className={`${inter.variable} ${fraunces.variable}`}>
      <head>
        <GtmScript />
        <Ga4Script />
      </head>
      <body>
        <GtmNoScript />
        <div className="flex min-h-screen flex-col">
          <Header siteName={config.site_name} isPaid={config.isPaid} />
          <main className="flex-1">{children}</main>
          <Footer
            siteName={config.site_name}
            address={config.address ?? ""}
            businessHours={config.business_hours ?? ""}
            waNumber={config.wa_number}
            isPaid={config.isPaid}
          />
        </div>
      </body>
    </html>
  );
}
