import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CinemaNavigation from "../components/cinema-navigation";

export const metadata: Metadata = {
  title: "Stories & Portfolio",
  description: "Explore the photography story categories at Yaseen Studio in Toranagallu, Bellary. Sample images are temporary placeholders.",
};

const stories = [
  { number: "01", category: "WEDDINGS", title: "The beginning of forever", image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1500&q=85", shape: "story-card-tall" },
  { number: "02", category: "BRIDAL", title: "Before the first look", image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1500&q=85", shape: "" },
  { number: "03", category: "NEWBORN", title: "A little new beginning", image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1500&q=85", shape: "" },
  { number: "04", category: "PORTRAITS", title: "A face, a thousand stories", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1500&q=85", shape: "story-card-tall" },
  { number: "05", category: "CELEBRATIONS", title: "A day held close", image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1500&q=85", shape: "" },
  { number: "06", category: "DETAILS", title: "The beauty in between", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1500&q=85", shape: "" },
];

export default function StoriesPage() {
  return (
    <main className="editorial-page cinema-subpage stories-archive-page">
      <CinemaNavigation />
      <section className="editorial-hero stories-archive-hero">
        <span>YASEEN STUDIO · TORANAGALLU, BELLARY</span>
        <h1>Stories worth<br /><em>coming back to.</em></h1>
        <p>A visual collection shaped around weddings, people and the moments that stay with us.</p>
        <a href="#selected-stories">EXPLORE THE COLLECTION <ArrowUpRight size={16} /></a>
      </section>
      <section className="stories-archive-intro" id="selected-stories">
        <div><span>01 / SELECTED STORY CATEGORIES</span><h2>Every story<br /><em>has its own light.</em></h2></div>
        <p>These categories show the kinds of stories and photography enquiries you can discuss with the studio. The photographs currently shown are temporary stock placeholders, not commissioned Yaseen Studio work. They will be replaced with original studio images.</p>
      </section>
      <section className="stories-archive-grid">
        {stories.map((story) => (
          <article className={story.shape} key={story.number}>
            <div className="stories-archive-image"><img src={story.image} alt={"Temporary stock placeholder for " + story.category.toLowerCase() + " photography"} loading="lazy" /><span>{story.number} / 06</span></div>
            <div className="stories-archive-caption"><span>{story.category}</span><h2>{story.title}</h2></div>
          </article>
        ))}
      </section>
      <p className="stories-archive-note">ALL IMAGES ON THIS PAGE ARE TEMPORARY STOCK PLACEHOLDERS · TO BE REPLACED WITH ORIGINAL STUDIO WORK</p>
      <section className="stories-archive-cta"><span>HAVE A STORY TO SHARE?</span><h2>Let’s make it<br /><em>your own.</em></h2><p>Tell us what you would like photographed and the studio will help you plan the next step.</p><a href="https://wa.me/918105201654?text=Hello%20Yaseen%20Studio!%20I%20would%20like%20to%20enquire%20about%20a%20photoshoot.">START A WHATSAPP ENQUIRY <ArrowUpRight size={16} /></a></section>
      <footer><Link href="/">YASEEN STUDIO</Link><Link href="/services">EXPLORE SERVICES ↗</Link></footer>
    </main>
  );
}
