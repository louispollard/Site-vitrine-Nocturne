import type { Metadata } from "next";
import { Manrope, Poppins, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { AnalyticsClient } from "@/components/analytics-client";
import { SiteShell } from "@/components/site-shell";
import { APP_NAME, CONTACT_EMAIL, DOWNLOAD_URL, INSTAGRAM_URL, SITE_URL } from "@/lib/constants";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap"
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${APP_NAME} | Les meilleures offres du soir`,
    template: `%s | ${APP_NAME}`
  },
  alternates: {
    canonical: SITE_URL
  },
  description:
    "Nocturne te permet de découvrir des offres et événements dans des bars, puis d'en profiter sur place avec un QR code.",
  openGraph: {
    title: `${APP_NAME} | Les meilleures offres du soir`,
    description:
      "Découvre des offres et événements, débloque ton QR code, profite sur place.",
    url: SITE_URL,
    siteName: APP_NAME,
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Nocturne - offres du soir"
      }
    ]
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/brand/nocturne-mark.png", type: "image/png" }
    ],
    shortcut: "/icon.svg",
    apple: "/brand/nocturne-mark.png"
  },
  twitter: {
    card: "summary_large_image",
    title: `${APP_NAME} | Les meilleures offres du soir`,
    description:
      "Découvre des offres et événements, débloque ton QR code, profite sur place.",
    images: ["/og.jpg"]
  },
  category: "lifestyle",
  other: {
    "app-download": DOWNLOAD_URL
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hasInstagramUrl = INSTAGRAM_URL.startsWith("http");
  const hasContactEmail = CONTACT_EMAIL.includes("@") && !CONTACT_EMAIL.includes("{");

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: APP_NAME,
    url: SITE_URL,
    ...(hasInstagramUrl ? { sameAs: [INSTAGRAM_URL] } : {}),
    ...(hasContactEmail ? { email: CONTACT_EMAIL } : {})
  };

  const webSiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: APP_NAME,
    url: SITE_URL
  };

  return (
    <html lang="fr">
      <body className={`${manrope.variable} ${spaceGrotesk.variable} ${poppins.variable} font-sans`}>
        <a href="#main-content" className="skip-link">
          Aller au contenu
        </a>
        <AnalyticsClient />
        <SiteShell>{children}</SiteShell>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, webSiteJsonLd])
          }}
        />
      </body>
    </html>
  );
}
