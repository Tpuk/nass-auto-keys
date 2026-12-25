import type { Metadata } from "next";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Nass Auto Keys | Автоключар Стара Загора",
  description:
    "Nass Auto Keys – изработка и програмиране на автомобилни ключове, аварийно отключване, имобилайзери, диагностика и софтуерни решения в Стара Загора и региона.",
  keywords: [
    "автоключар Стара Загора",
    "изработка на автомобилни ключове",
    "програмиране на ключове",
    "аварийно отключване",
    "имобилайзер",
    "Nass Auto Keys",
    "ключове Mercedes",
    "ключове BMW",
    "ключове Audi",
    "ключове Volkswagen"
  ],
  openGraph: {
    title: "Nass Auto Keys | Автоключар Стара Загора",
    description:
      "Професионални автоключарски услуги, имобилайзери, диагностика и автомобилна електроника.",
    locale: "bg_BG",
    type: "website",
    siteName: "Nass Auto Keys"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: "Nass Auto Keys",
    description: "Автоключарски услуги, автомобилни ключове, имобилайзери и диагностика.",
    telephone: "+359878441442",
    email: "autokeys.stz@gmail.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Братя Жекови 62, вх. Г",
      addressLocality: "Стара Загора",
      addressCountry: "BG"
    },
    areaServed: ["Стара Загора", "Казанлък", "Раднево", "Чирпан", "Нова Загора", "България"],
    url: SITE_URL,
    image: `${SITE_URL}/nass-auto-keys-logo.jpg`,
    sameAs: ["https://www.facebook.com/share/1AL6YXibfQ/", "https://maps.app.goo.gl/iEf98S1nPoaZHjJWA"],
    priceRange: "$$"
  };

  return (
    <html lang="bg">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        {children}
      </body>
    </html>
  );
}
