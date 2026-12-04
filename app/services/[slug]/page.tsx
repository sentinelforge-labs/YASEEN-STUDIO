import type { Metadata } from "next";
import Link from "next/link";
import { allServices } from "../catalog";

type Props = { params: { slug: string } };
const descriptions: Record<string, string> = {
  "bridal-photography":"A considered collection of bridal portraits, getting-ready details and meaningful moments. Share your ceremony date and the style you have in mind.",
  "wedding-shoot":"Photography for the ceremonies, people and details that make your wedding yours. Discuss the schedule, venue and coverage you need.",
  "newborn-shoot":"A gentle, baby-led session planned around comfort, timing and the style you prefer. Discuss safety, location and arrangements before booking."
};
export async function generateStaticParams() { return allServices.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const service = allServices.find((item) => item.slug === params.slug);
  return { title: service ? service.title : "Photography Service", description: service ? "Enquire about " + service.title + " at Yaseen Studio, Toranagallu, Bellary." : "Photography services at Yaseen Studio." };
}
export default function ServicePage({params}: Props) {
  const service = allServices.find((item) => item.slug === params.slug);
  if (!service) return <main className="service-detail cinema-subpage"><h1>Service not found</h1><Link href="/services">View all services</Link></main>;
  const description = descriptions[service.slug] || "Tell us what you have in mind for " + service.title.toLowerCase() + ". We’ll discuss the requirements and confirm whether this service is available, along with the suitable options, timing and quote.";
  const message = encodeURIComponent("Hello Yaseen Studio! I would like to enquire about " + service.title + ". Please let me know if this service is available and share the details. My name is: ____; My phone number: ____; Preferred date: ____.");
  const wa = "https://wa.me/918105201654?text=" + message;
  return <main className="service-detail">
    <header className="service-detail-nav"><Link href="/" className="service-detail-brand">YASEEN <i>STUDIO</i></Link><Link href="/services">ALL SERVICES ↗</Link></header>
    <section className="service-detail-hero" style={{backgroundImage:"linear-gradient(90deg,rgba(13,14,13,.86),rgba(13,14,13,.35)),url(https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1800&q=85)"}}>
      <span>{service.group.toUpperCase()} · TORANAGALLU</span><h1>{service.title}</h1><p>{description}</p><a href={wa}>ENQUIRE ON WHATSAPP ↗</a>
    </section>
    <section className="service-detail-content"><span>LET’S PLAN YOUR SESSION</span><h2>Made around<br/><em>your moment.</em></h2><ul><li>Share your date, location and what you need</li><li>Discuss style, coverage and any special requirements</li><li>Confirm availability, deliverables and quote directly with the studio</li></ul><div className="service-callout"><h3>Would you like us to call you?</h3><p>Start a WhatsApp message with your name and phone number. The studio can reply and arrange a call with you.</p><a href={wa}>REQUEST A CALL ↗</a></div></section>
    <footer className="service-detail-footer"><Link href="/">YASEEN STUDIO</Link><span>MONDAY – SUNDAY · 9:00 AM – 9:00 PM</span><Link href="/services">ALL SERVICES ↗</Link></footer>
  </main>;
}
