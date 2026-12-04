import type { Metadata } from "next";
import "./globals.css";
import CinemaScrollProgress from "./components/cinema-scroll-progress";

export const metadata: Metadata = {
  title: { default: "Yaseen Studio | Photography in Toranagallu, Bellary", template: "%s | Yaseen Studio" },
  description: "Yaseen Studio creates heartfelt wedding photography, portraits, event coverage and creative shoots in Toranagallu, Bellary, Karnataka. Enquire on WhatsApp.",
  keywords: ["Yaseen Studio", "photography in Toranagallu", "photo studio Bellary", "wedding photographer Bellary", "portrait photography"],
  openGraph: { type: "website", locale: "en_IN", title: "Yaseen Studio | Stories in Every Frame", description: "Photography, portraits and celebrations in Toranagallu, Bellary." },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-IN"><body><CinemaScrollProgress />{children}</body></html>;
}
