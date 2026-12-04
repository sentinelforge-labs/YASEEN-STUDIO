import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import CinemaNavigation from "./components/cinema-navigation";

export default function NotFound() {
  return (
    <main className="editorial-page cinema-subpage">
      <CinemaNavigation />
      <section className="editorial-hero" style={{ background: "linear-gradient(120deg,#24231f,#4a4438)", minHeight: "78vh" }}>
        <span>YASEEN STUDIO · 404</span>
        <h1>This frame<br /><em>is missing.</em></h1>
        <p>The page you’re looking for may have moved. Let’s get you back to the stories.</p>
        <Link href="/" className="not-found-home"><ArrowLeft size={16} /> BACK TO HOME <ArrowUpRight size={16} /></Link>
      </section>
      <footer><Link href="/">YASEEN STUDIO</Link><Link href="/contact">CONTACT THE STUDIO ↗</Link></footer>
    </main>
  );
}
