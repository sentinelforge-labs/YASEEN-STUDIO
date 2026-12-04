import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yaseen Studio — Stories in Every Frame",
  description: "Premium photography and cinematic portraits in Toranagallu, Bellary.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}