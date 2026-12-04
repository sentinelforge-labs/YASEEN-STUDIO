import Link from "next/link";
import { serviceGroups } from "./catalog";

export const metadata = { title: "Photography Services", description: "Explore photography, wedding, portrait, event, commercial and photo studio services at Yaseen Studio, Toranagallu, Bellary." };

export default function ServicesPage() {
  return <main className="service-detail cinema-subpage">
    <header className="service-detail-nav"><Link href="/" className="service-detail-brand">YASEEN <i>STUDIO</i></Link><Link href="/#contact">CONTACT ↗</Link></header>
    <section className="service-detail-hero" style={{backgroundImage:"linear-gradient(90deg,rgba(13,14,13,.88),rgba(13,14,13,.45)),url(https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2000&q=85)"}}>
      <span>YASEEN STUDIO · TORANAGALLU · BELLARY</span><h1>Every story<br/>has its frame.</h1><p>Explore our photography and studio service catalogue. Tell us what you need and we’ll confirm the best options, availability and quote with you.</p><a href="https://wa.me/918105201654?text=Hello%20Yaseen%20Studio!%20I%20would%20like%20to%20enquire%20about%20your%20photography%20services.">ENQUIRE ON WHATSAPP ↗</a>
    </section>
    <section className="service-catalogue">
      {serviceGroups.map((group, index) => <section className="catalogue-group" key={group.title}><div className="catalogue-heading"><span>0{index+1} / SERVICE COLLECTION</span><h2>{group.title}</h2><p>{group.intro}</p></div><div className="catalogue-links">{group.items.map(([slug,title]) => <Link href={"/services/"+slug} key={slug}><span>{title}</span><b>↗</b></Link>)}</div></section>)}
      <p className="catalogue-note">Service availability may vary. Some items are additional enquiry categories, not confirmed standard packages. Please contact Yaseen Studio to confirm whether a service is offered, along with pricing and delivery details.</p>
    </section>
    <footer className="service-detail-footer"><Link href="/">YASEEN STUDIO</Link><span>TORANAGALLU · BELLARY, KARNATAKA</span><Link href="/#contact">CONTACT ↗</Link></footer>
  </main>;
}
