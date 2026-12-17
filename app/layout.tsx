import React from "react"
import type { Metadata } from "next"
import { Plus_Jakarta_Sans, Playfair_Display, Great_Vibes } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { SITE_URL, business } from "@/lib/site"
import { services } from "@/lib/services"

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" })
const playfair = Playfair_Display({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-playfair" })
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-greatvibes" })

export const metadata: Metadata = {
  // ✅ TITLE SEO LOKAL KUAT
  title: "Imelda Salon| Salon & Makeup Artist Tarutung-Garoga Tapanuli Utara",

  // ✅ DESCRIPTION SEO LOKAL
  description:
    "Imelda Salon adalah salon kecantikan profesional di Garoga, Tarutung, Tapanuli Utara yang menyediakan layanan perawatan rambut, makeup artist (MUA), rias pengantin, hair styling, dan kecantikan wanita. Melayani pelanggan Tarutung dan sekitarnya dengan hasil riasan elegan, pelayanan ramah, dan harga terjangkau.",

  // ✅ KEYWORDS
  keywords: [
    "Salon Tarutung",
    "salon kecantikan Tarutung",
    "salon rambut Tarutung",
    "makeup artist Tarutung",
    "rias pengantin Tarutung",
    "potong rambut Tarutung",
    "hair styling Tarutung",
    "hairdo Tarutung",
    "salon wanita Tarutung",
    "salon tarutung garoga",
    "salon tarutung",
    "Salon Garoga",
    "Salon Tapanuli Utara",
    "Makeup Artist Tarutung",
    "Rias Pengantin Tarutung",
    "Salon Kecantikan Tarutung",
  ],

  metadataBase: new URL(SITE_URL),

  // ✅ CANONICAL URL: "./" = URL halaman itu sendiri, jadi tiap halaman punya canonical masing-masing
  alternates: {
    canonical: "./",
  },

  // ✅ OPEN GRAPH (SEO + SHARE FB/WA)
  openGraph: {
    title: "Imelda Salon Tarutung | Salon & Makeup Artist Garoga",
    description:
      "Salon kecantikan profesional di Garoga & Tarutung. Layanan rambut, makeup artist, dan rias pengantin.",
    url: "./",
    siteName: "Imelda Salon",
    locale: "id_ID",
    type: "website",
  },

  // ✅ GOOGLE VERIFICATION (PUNYA KAMU)
  verification: {
    google: "EojTxLlWahNp6ERDt2i6uBGbyQxDm0tH4O1voWlgT4k",
  },

  generator: "Next.js",

  icons: {
    icon: "/apple-icon.png",
    apple: "/apple-icon.png",
  },
}

// Schema.org BeautySalon untuk seluruh situs. Halaman layanan merujuk ke sini lewat @id.
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": `${SITE_URL}/#salon`,
  name: business.name,
  description: business.description,
  url: SITE_URL,
  image: `${SITE_URL}/apple-icon.png`,
  telephone: business.phone,
  priceRange: "Rp15.000 - Rp2.000.000",
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.locality,
    addressRegion: business.address.region,
    postalCode: business.address.postalCode,
    addressCountry: "ID",
  },
  geo: { "@type": "GeoCoordinates", latitude: business.geo.lat, longitude: business.geo.lng },
  hasMap: business.maps,
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: business.hours.opens,
    closes: business.hours.closes,
  },
  areaServed: business.areaServed.map((name) => ({ "@type": "City", name })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Layanan Imelda Salon",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: `${s.title} ${s.script}`, description: s.description, url: `${SITE_URL}/layanan/${s.slug}` },
    })),
  },
}

import { MobileNav } from "@/components/mobile-nav"
import { LanguageProvider } from "@/lib/language-context"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${jakarta.variable} ${playfair.variable} ${script.variable}`}>
      <body className="font-sans antialiased pb-24 md:pb-0">
        <LanguageProvider>
          {children}
          <MobileNav />
        </LanguageProvider>
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }} />
      </body>
    </html>
  )
}
