import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Image, WandSparkles, ShieldCheck } from "lucide-react";
import CinemaNavigation from "../components/cinema-navigation";
import AIPhotoWorkbench from "./ai-photo-workbench";

export const metadata: Metadata = {
  title: "AI Photo Studio",
  description: "Try AI-assisted portrait editing at Yaseen Studio in Toranagallu, Bellary.",
};

const plannedFeatures = [
  { icon: Image, number: "01", title: "Portrait refinement", copy: "Explore considered retouching and portrait enhancements while keeping the person recognisably themselves." },
  { icon: WandSparkles, number: "02", title: "Creative treatments", copy: "Experiment with carefully designed visual styles and cinematic finishes for selected photographs." },
  { icon: ShieldCheck, number: "03", title: "Clear photo handling", copy: "Photos are processed for the edit and are not saved by the Yaseen Studio website." },
];

const interestLink = "https://wa.me/918105201654?text=" + encodeURIComponent("Hello Yaseen Studio! I’m interested in the AI Photo Studio.");

export default function AIPhotoStudioPage() {
  return (
    <main className="editorial-page cinema-subpage ai-studio-page">
      <CinemaNavigation />
      <section className="editorial-hero ai-studio-hero">
        <span>YASEEN STUDIO · A NEW CREATIVE TOOL</span>
        <h1>Your photo.<br /><em>A new perspective.</em></h1>
        <p>An AI-assisted space for thoughtful portrait refinements and creative treatments — shaped around the photograph, never the other way around.</p>
        <a href="#try-ai-studio">TRY THE AI PHOTO STUDIO <ArrowUpRight size={16} /></a>
        <div className="ai-studio-status"><span className="ai-status-dot" /> POWERED BY CLOUDFLARE WORKERS AI <span>·</span> FLUX.2 KLEIN 4B</div>
      </section>
      <section className="ai-studio-intro">
        <span>01 / THE IDEA</span>
        <div><h2>Technology with<br /><em>a human eye.</em></h2><p>AI can open up new creative possibilities. Start with a natural portrait treatment, a cinematic finish or a clean studio look. The original photo is prepared in your browser before it is sent for processing.</p></div>
      </section>
      <section className="ai-studio-features">
        {plannedFeatures.map(({ icon: Icon, number, title, copy }) => (
          <article key={number}>
            <div className="ai-feature-top"><span>{number}</span><Icon size={22} strokeWidth={1.3} /></div>
            <h2>{title}</h2><p>{copy}</p>
          </article>
        ))}
      </section>
      <AIPhotoWorkbench />
      <section className="ai-studio-notice">
        <ShieldCheck size={23} />
        <div><h2>Photo handling matters.</h2><p>Only upload a photo you have permission to use. The image is sent to Cloudflare Workers AI for processing and is not stored by this website. Avoid sensitive or private photographs.</p></div>
      </section>
      <section className="ai-studio-cta">
        <span>NEED A PHOTOGRAPHER TOO?</span>
        <h2>Let’s create<br /><em>something lasting.</em></h2>
        <p>For bridal, wedding and newborn photography enquiries, message the studio.</p>
        <a href={interestLink} target="_blank" rel="noreferrer">MESSAGE YASEEN STUDIO <ArrowUpRight size={16} /></a>
      </section>
      <footer><Link href="/">YASEEN STUDIO</Link><Link href="/contact">CONTACT THE STUDIO ↗</Link></footer>
    </main>
  );
}
