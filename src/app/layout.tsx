import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { SITE, CONTACT } from "@/lib/constants";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Tours & Experiences in Vlorë, Albania`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "Vlorë tours",
    "Albanian Riviera tours",
    "Vlorë boat trip",
    "Sazan Island tour",
    "Albania tourism",
    "Karaburun Peninsula",
    "things to do in Vlorë",
    "Albanian coast tours",
    "Vlorë travel guide",
    "Albania guided tours",
    "Vlorë excursions",
    "summer in Albania",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    alternateLocale: ["sq_AL", "it_IT", "de_DE"],
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Tours & Experiences in Vlorë, Albania`,
    description: SITE.description,
    images: [
      {
        url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&fit=crop",
        width: 1200,
        height: 630,
        alt: "Albanian Riviera coastline near Vlorë, Albania — Vlore Explorer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | Tours & Experiences in Vlorë, Albania`,
    description: SITE.description,
    images: ["https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&fit=crop"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE.url,
  },
  category: "travel",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "TouristInformationCenter",
      "@id": `${SITE.url}/#business`,
      name: SITE.name,
      description: SITE.description,
      url: SITE.url,
      telephone: CONTACT.phone,
      email: CONTACT.email,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Vlorë",
        addressCountry: "AL",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 40.4667,
        longitude: 19.4833,
      },
      priceRange: "€€",
      currenciesAccepted: "EUR, ALL",
      paymentAccepted: "Cash, Credit Card",
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday",
        ],
        opens: "08:00",
        closes: "20:00",
      },
      sameAs: [
        "https://instagram.com/vlore_explorer",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Tours & Experiences",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "TouristTrip",
              name: "Albanian Riviera Boat Tour",
              description: "Full-day boat tour along the Albanian Riviera with snorkeling",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "TouristTrip",
              name: "Sazan Island & Karaburun",
              description: "Explore Sazan Island and the Karaburun marine reserve",
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: ["en", "sq"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        {/* Skip to main content — WCAG 2.4.1 */}
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
