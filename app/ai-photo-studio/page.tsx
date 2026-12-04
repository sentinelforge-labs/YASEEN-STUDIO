import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Image, WandSparkles, ShieldCheck } from "lucide-react";
import CinemaNavigation from "../components/cinema-navigation";

export const metadata: Metadata = {
  title: "AI Photo Studio",
  description: "Discover the upcoming AI Photo Studio experience from Yaseen Studio in Toranagallu, Bellary.",
};

const plannedFeatures = [
  { icon: Image, number: "01", title: "Portrait refinement", copy: "Explore considered retouching and portrait enhancements while keeping the person recognisably themselves." },
  { icon: WandSparkles, number: "02", title: "Creative treatments", copy: "Experiment with carefully designed visual styles and cinematic finishes for selected photographs." },
  { icon: ShieldCheck, number: "03", title: "Clear photo handling", copy: "Before uploads launch, the studio will publish how images are processed, stored and deleted." },
];

const interestLink = "https://wa.me/918105201654?text=" + encodeURIComponent("Hello Yaseen Studio! I’m interested in the upcoming AI Photo Studio. Please let me know when it is available.");

export default function AIPhotoStudioPage() {
  return (
    <main className="editorial-page cinema-subpage ai-studio-page">
      <CinemaNavigation />
      <section className="editorial-hero ai-studio-hero">
        <span>YASEEN STUDIO · A NEW CREATIVE TOOL</span>
        <h1>Your photo.<br /><em>A new perspective.</em></h1>
        <p>An upcoming space for thoughtful AI-assisted photo treatments, portrait refinements and creative ideas — shaped around the photograph, never the other way around.</p>
        <a href={interestLink} target="_blank" rel="noreferrer">GET LAUNCH UPDATES <ArrowUpRight size={16} /></a>
        <div className="ai-studio-status"><span className="ai-status-dot" /> IN DEVELOPMENT <span>·</span> NOT OPEN FOR UPLOADS YET</div>
      </section>
      <section className="ai-studio-intro">
        <span>01 / THE IDEA</span>
        <div><h2>Technology with<br /><em>a human eye.</em></h2><p>AI can open up new creative possibilities. Our aim is to make those tools simple to explore, with clear choices and a careful approach to the original photograph.</p></div>
      </section>
      <section className="ai-studio-features">
        {plannedFeatures.map(({ icon: Icon, number, title, copy }) => (
          <article key={number}>
            <div className="ai-feature-top"><span>{number}</span><Icon size={22} strokeWidth={1.3} /></div>
            <h2>{title}</h2><p>{copy}</p>
          </article>
        ))}
      </section>
      <section className="ai-studio-notice">
        <ShieldCheck size={23} />
        <div><h2>Uploads are not enabled yet.</h2><p>There is no photo-processing or upload service connected to this page today. Please do not upload or send private photographs for AI editing until the official feature and its privacy details are published.</p></div>
      </section>
      <section className="ai-studio-cta">
        <span>BE PART OF WHAT COMES NEXT</span>
        <h2>Interested in<br /><em>trying it first?</em></h2>
        <p>Message the studio and ask to hear when the AI Photo Studio is ready.</p>
        <a href={interestLink} target="_blank" rel="noreferrer">MESSAGE YASEEN STUDIO <ArrowUpRight size={16} /></a>
      </section>
      <footer><Link href="/">YASEEN STUDIO</Link><Link href="/contact">CONTACT THE STUDIO ↗</Link></footer>
    </main>
  );
}
