import Link from "next/link";
import CinemaNavigation from "../components/cinema-navigation";
import { serviceGroups } from "./catalog";

export const metadata = {
  title: "Photography Services",
  description: "Enquire about bridal photography, wedding shoots and newborn photography at Yaseen Studio in Toranagallu, Bellary.",
};

export default function ServicesPage() {
  return (
    <main className="service-detail cinema-subpage">
      <CinemaNavigation />
      <section
        className="service-detail-hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg,rgba(13,14,13,.88),rgba(13,14,13,.45)),url(https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=2000&q=85)",
        }}
      >
        <span>YASEEN STUDIO · TORANAGALLU · BELLARY</span>
        <h1>Every story<br />has its frame.</h1>
        <p>Thoughtful photography for meaningful moments. Explore the studio’s confirmed photography enquiry categories.</p>
        <a href="https://wa.me/918105201654?text=Hello%20Yaseen%20Studio!%20I%20would%20like%20to%20enquire%20about%20your%20photography%20services.">ENQUIRE ON WHATSAPP ↗</a>
      </section>
      <section className="service-catalogue">
        {serviceGroups.map((group, index) => (
          <section className="catalogue-group" key={group.title}>
            <div className="catalogue-heading">
              <span>0{index + 1} / SERVICE COLLECTION</span>
              <h2>{group.title}</h2>
              <p>{group.intro}</p>
            </div>
            <div className="catalogue-links">
              {group.items.map(([slug, title]) => (
                <Link href={"/services/" + slug} key={slug}>
                  <span>{title}</span><b>↗</b>
                </Link>
              ))}
            </div>
          </section>
        ))}
        <p className="catalogue-note">Contact the studio to confirm availability, timing, coverage and pricing for your preferred date.</p>
      </section>
      <footer className="service-detail-footer">
        <Link href="/">YASEEN STUDIO</Link>
        <span>TORANAGALLU · BELLARY, KARNATAKA</span>
        <Link href="/contact">CONTACT ↗</Link>
      </footer>
    </main>
  );
}
