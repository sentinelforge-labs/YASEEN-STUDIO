import type { Metadata } from "next";
import "./globals.css";
import CinemaScrollProgress from "./components/cinema-scroll-progress";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yaseen-studio.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Yaseen Studio | Photography in Toranagallu, Bellary", template: "%s | Yaseen Studio" },
  description: "Yaseen Studio welcomes enquiries for bridal photography, wedding shoots and newborn photography in Toranagallu, Bellary, Karnataka. Contact the studio on WhatsApp.",
  keywords: ["Yaseen Studio", "photography in Toranagallu", "photo studio Bellary", "wedding photographer Bellary", "bridal photography", "newborn photography"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Yaseen Studio",
    title: "Yaseen Studio | Stories in Every Frame",
    description: "Bridal, wedding and newborn photography enquiries in Toranagallu, Bellary.",
  },
  twitter: { card: "summary_large_image", title: "Yaseen Studio", description: "Photography and visual stories in Toranagallu, Bellary." },
  robots: { index: true, follow: true },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": siteUrl + "/#studio",
  name: "Yaseen Studio",
  url: siteUrl,
  telephone: "+918105201654",
  description: "Photography studio in Toranagallu, Bellary, Karnataka, India. Enquiries welcome for bridal photography, wedding shoots and newborn photography.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Toranagallu",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  openingHoursSpecification: [{
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "21:00",
  }],
  sameAs: ["https://www.justdial.com/Bellary/Yaseen-Studio-Toranagallu/9999P8392-8392-230910163722-W1F3_BZDET"],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <CinemaScrollProgress />
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }} />
      </body>
    </html>
  );
}
