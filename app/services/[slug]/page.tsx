import type { Metadata } from "next";
import Link from "next/link";

const services = {
  "bridal-photography": {
    title: "Bridal Photography",
    eyebrow: "THE BRIDAL STORY",
    description: "A considered collection of bridal portraits, details and candid moments. Tell us about your ceremony, the look you have in mind and the date you would like to reserve.",
    details: ["Bridal portraits and getting-ready moments", "Details, attire and meaningful personal touches", "A photography plan shaped around your schedule"],
    image: "https://images.unsplash.com/photo-1594552072238-b8a1c2c4c9b4?auto=format&fit=crop&w=1800&q=85"
  },
  "wedding-shoot": {
    title: "Wedding Shoot",
    eyebrow: "THE WEDDING STORY",
    description: "From the anticipation before the ceremony to the joy of the celebration, plan photography that reflects the people and moments that make your wedding yours.",
    details: ["Discuss ceremony and event coverage", "Share your date, venue and key moments", "Confirm deliverables and package details directly with the studio"],
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1800&q=85"
  },
  "newborn-shoot": {
    title: "Newborn Shoot",
    eyebrow: "THE LITTLE BEGINNINGS",
    description: "Preserve the tiny details and first days with a gentle, baby-led photography session. Discuss timing, comfort and the style you prefer before booking.",
    details: ["Plan around your baby's comfort and routine", "Discuss preferred backgrounds and styling", "Confirm session location, timing and delivery options"],
    image: "https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1800&q=85"
  }
} as const;

type Slug = keyof typeof services;
export function generateStaticParams() { return Object.keys(services).map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const service = services[params.slug as Slug];
  return { title: service ? service.title : "Photography Services", description: service?.description };
}
export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services[params.slug as Slug];
  if (!service) return <main className="service-detail"><h1>Service not found</h1><Link href="/">Return to Yaseen Studio</Link></main>;
  const message = encodeURIComponent("Hello Yaseen Studio! I would like to enquire about " + service.title + ". Please call me back. My name is: ____; My phone number is: ____; Preferred date: ____.");
  const wa = "https://wa.me/918105201654?text=" + message;
  return <main className="service-detail">
    <header className="service-detail-nav"><Link href="/" className="service-detail-brand">YASEEN <i>STUDIO</i></Link><Link href="/#services">ALL SERVICES ↗</Link></header>
    <section className="service-detail-hero" style={{backgroundImage:"linear-gradient(90deg,rgba(13,14,13,.82),rgba(13,14,13,.25)),url("+service.image+")"}}>
      <span>{service.eyebrow} · TORANAGALLU</span><h1>{service.title}</h1><p>{service.description}</p><a href={wa}>ENQUIRE ON WHATSAPP ↗</a>
    </section>
    <section className="service-detail-content"><span>YOUR SESSION</span><h2>Made around<br/><em>your moment.</em></h2><ul>{service.details.map((detail)=><li key={detail}>{detail}</li>)}</ul><div className="service-callout"><h3>Would you like us to call you?</h3><p>Start a WhatsApp message with your name and phone number. The studio can reply and arrange a call with you.</p><a href={wa}>REQUEST A CALL ↗</a></div></section>
    <footer className="service-detail-footer"><Link href="/">YASEEN STUDIO</Link><span>MONDAY – SUNDAY · 9:00 AM – 9:00 PM</span><Link href="/#contact">CONTACT ↗</Link></footer>
  </main>;
}
