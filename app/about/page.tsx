import type { Metadata } from "next";
import Link from "next/link";
import CinemaNavigation from "../components/cinema-navigation";
import { ArrowUpRight, Camera, Heart, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About Yaseen Studio",
  description: "Meet Yaseen Studio, a photography studio in Toranagallu, Bellary. Discover our approach to bridal, wedding and newborn photography.",
};

const principles = [
  {
    number: "01",
    icon: Heart,
    title: "Begin with people",
    copy: "Every shoot starts with a conversation. We want to understand who the photographs are for, what matters to you and how you hope to remember the day.",
  },
  {
    number: "02",
    icon: Camera,
    title: "Make room for the moment",
    copy: "From the planned portraits to the small in-between moments, the aim is to create photographs that feel considered and personal.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Finish with care",
    copy: "Editing and final delivery are part of the experience. We discuss the finish, format and details with you before your photographs are finalised.",
  },
];

export default function AboutPage() {
  return (
    <main className="editorial-page cinema-subpage about-story-page">
      <CinemaNavigation />

      <section className="editorial-hero about-hero about-story-hero">
        <span>ABOUT YASEEN STUDIO · TORANAGALLU, BELLARY</span>
        <h1>Good photographs<br /><em>feel like memories.</em></h1>
        <p>We believe the best photographs do more than show how a moment looked. They help you remember how it felt.</p>
        <a href="#our-story" className="about-scroll-link">SCROLL TO GET TO KNOW US <span>↓</span></a>
      </section>

      <section className="about-story-intro" id="our-story">
        <div className="about-story-intro-label"><span>01 / THE STUDIO</span><span>LOCAL ROOTS · PERSONAL STORIES</span></div>
        <div className="about-story-intro-grid">
          <h2>A little studio<br /><em>for life’s big moments.</em></h2>
          <div>
            <p className="about-story-lead">Yaseen Studio is a photography studio based in Toranagallu, Bellary, Karnataka.</p>
            <p>We welcome enquiries for bridal photography, wedding shoots and newborn photography. Every occasion is different, so we like to understand your plans first and talk through the style, timing and details that matter to you.</p>
            <p>Whether you are preparing for a celebration or welcoming someone new into the family, our intention is simple: make the experience comfortable and create photographs you will be glad to return to.</p>
          </div>
        </div>
      </section>

      <section className="about-story-image">
        <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2000&q=85" alt="Camera prepared for a photography session" />
        <div><span>YASEEN STUDIO</span><p>Thoughtful photographs.<br /><em>Meaningful memories.</em></p></div>
        <small>Temporary image · to be replaced with an original studio photograph</small>
      </section>

      <section className="about-approach">
        <div className="about-approach-heading">
          <span>02 / HOW WE WORK</span>
          <h2>A thoughtful approach<br /><em>from hello to delivery.</em></h2>
          <p>Good work starts with listening. Here are the things we keep in mind when planning a shoot with you.</p>
        </div>
        <div className="about-principles">
          {principles.map(({ number, icon: Icon, title, copy }) => (
            <article className="about-principle" key={number}>
              <div className="about-principle-top"><span>{number}</span><Icon size={22} strokeWidth={1.3} /></div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about-what-matters">
        <div className="about-what-image">
          <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1300&q=85" alt="Wedding celebration detail" />
          <small>Temporary image · replace with Yaseen Studio work</small>
        </div>
        <div className="about-what-copy">
          <span>03 / WHAT MATTERS</span>
          <h2>Your story<br /><em>sets the direction.</em></h2>
          <p>There is no one-size-fits-all way to photograph a wedding or a growing family. We take time to hear what you have in mind, talk through the possibilities and confirm the practical details before the shoot.</p>
          <p>Availability, coverage, editing and delivery can all be discussed with the studio when you enquire.</p>
          <Link href="/services">EXPLORE PHOTOGRAPHY SERVICES <ArrowUpRight size={16} /></Link>
        </div>
      </section>

      <section className="about-story-cta">
        <span>LET’S MAKE SOMETHING MEANINGFUL</span>
        <h2>Have a moment<br /><em>coming up?</em></h2>
        <p>Tell us a little about it. We’ll be happy to talk through your photography enquiry.</p>
        <Link href="/contact">GET IN TOUCH <ArrowUpRight size={16} /></Link>
      </section>

      <footer className="about-story-footer">
        <Link href="/">YASEEN STUDIO</Link>
        <span>TORANAGALLU · BELLARY · KARNATAKA</span>
        <Link href="/contact">START A CONVERSATION ↗</Link>
      </footer>
    </main>
  );
}
