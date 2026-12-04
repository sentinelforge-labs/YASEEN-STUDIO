"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, useSpring } from "framer-motion";
import { ArrowDown, ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import FilmReel from "./components/film-reel";
import ImmersiveCameraWorld from "./components/immersive-camera-world";

const wa = "https://wa.me/918105201654?text=" + encodeURIComponent("Hello Yaseen Studio! I'd like to enquire about a photoshoot.");
const stories = [
  { no: "01", name: "The beginning of forever", kind: "WEDDINGS", src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1600&q=90", shape: "story-tall" },
  { no: "02", name: "A face, a thousand stories", kind: "PORTRAITS", src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1400&q=90", shape: "story-wide" },
  { no: "03", name: "A day held close", kind: "CELEBRATIONS", src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=90", shape: "story-wide" },
  { no: "04", name: "The beauty of becoming", kind: "PORTRAITS", src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=90", shape: "story-tall" },
];
const nav = [["Studio", "/about"], ["Stories", "/stories"], ["Films", "/films"], ["Services", "/services"], ["AI Studio", "/ai-photo-studio"]];
const services = [["01", "Bridal photography", "Thoughtful portraits and meaningful bridal moments."], ["02", "Wedding shoots", "The ceremonies, people and details of your wedding day."], ["03", "Newborn shoots", "Gentle photography for a new beginning."]];

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 54 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .16 }} transition={{ duration: .95, delay, ease: [0.22, 1, .36, 1] }}>{children}</motion.div>;
}


function ScrollGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.25 });
  const x = useTransform(smoothProgress, (value) => { const travel = typeof window !== "undefined" && window.innerWidth < 560 ? 344 : typeof window !== "undefined" && window.innerWidth < 800 ? 316 : 205; return `-${value * travel}vw`; });
  const reduced = useReducedMotion();
  const frames = [
    { number: "01", title: "The promise", type: "WEDDINGS", src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1800&q=90" },
    { number: "02", title: "The people", type: "PORTRAITS", src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=90" },
    { number: "03", title: "The feeling", type: "CELEBRATIONS", src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1800&q=90" },
  ];
  return <section ref={sectionRef} className="scroll-gallery-section" aria-label="A story in three frames">
    <div className="scroll-gallery-sticky">
      <div className="scroll-gallery-heading"><span>03 — A STORY IN MOTION</span><p>SCROLL TO MOVE THROUGH THE MOMENTS <i>↓</i></p></div>
      <div className="scroll-gallery-track-window">
        <motion.div className="scroll-gallery-track" style={reduced ? undefined : { x }}>
          <div className="scroll-gallery-intro"><span className="cinema-kicker">A LITTLE MORE THAN A PICTURE</span><h2>Every story<br/>has its own<br/><em>rhythm.</em></h2><p>Move through the moments. Stay for the feeling.</p></div>
          {frames.map((frame) => <article className="scroll-gallery-frame" key={frame.number}><div className="scroll-gallery-image"><img src={frame.src} alt={frame.title}/><span>{frame.number} / 03</span></div><div className="scroll-gallery-caption"><span>{frame.type}</span><h3>{frame.title}</h3></div></article>)}
          <div className="scroll-gallery-outro"><span className="cinema-kicker">YASEEN STUDIO · TORANAGALLU</span><h2>Keep the<br/><em>feeling.</em></h2><p>Some moments deserve to stay with us.</p></div>
        </motion.div>
      </div>
      <div className="scroll-gallery-progress"><span>THE STORY</span><div><motion.i style={reduced ? undefined : { scaleX: smoothProgress, transformOrigin: "left" }}/></div><span>03 / 03</span></div>
    </div>
  </section>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, .9], [1, .25]);
  const reduced = useReducedMotion();
  return <main className="cinema-site" id="top">
    <div className="cinema-topline"><span>TORANAGALLU · BELLARY · INDIA</span><span>PHOTOGRAPHY / FILM / FEELING</span><span>EST. IN THE MOMENT</span></div>
    <header className="cinema-nav">
      <a className="cinema-brand" href="#top"><span className="cinema-monogram">Y.</span><span>YASEEN <i>STUDIO</i></span></a>
      <nav className="cinema-links">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <a className="cinema-nav-cta" href={wa} target="_blank" rel="noreferrer">START A STORY <ArrowUpRight size={15}/></a>
      <button className="cinema-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button>
      <div className={menuOpen ? "cinema-menu-overlay is-open" : "cinema-menu-overlay"} aria-hidden={!menuOpen}><div className="cinema-menu-overlay-inner"><span className="cinema-kicker">YASEEN STUDIO · EXPLORE</span>{nav.map(([label, href], i) => <a key={label} href={href} onClick={() => setMenuOpen(false)}><span>0{i+1}</span>{label}<ArrowUpRight/></a>)}<a className="cinema-menu-talk" href={wa} target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)}>LET’S TALK ON WHATSAPP <MessageCircle/></a><span className="cinema-menu-location">TORANAGALLU · BELLARY · KARNATAKA</span></div></div>
    </header>

    <section ref={heroRef} className="cinema-hero">
      <motion.div className="cinema-hero-photo" style={reduced ? undefined : { y: heroY }} />
      <ImmersiveCameraWorld />
      <div className="cinema-hero-overlay"/>
      <motion.div className="cinema-hero-copy" style={reduced ? undefined : { opacity: heroOpacity }}>
        <motion.span className="cinema-kicker" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }}>A PHOTOGRAPHY HOUSE · KARNATAKA</motion.span>
        <motion.h1 initial={reduced ? false : { opacity: 0, y: 70 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.15, delay: .12, ease: [.2, .75, .25, 1] }}>Life happens.<br/><em>We make it</em><br/>last forever.</motion.h1>
        <motion.div className="cinema-hero-foot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8, duration: 1 }}>
          <p>Honest photographs.<br/>Stories with a soul.</p>
          <a href="#manifesto" className="cinema-scroll"><span>SCROLL TO DISCOVER</span><i><ArrowDown size={17}/></i></a>
          <span className="cinema-hero-count">01 / 05<br/>YASEEN STUDIO</span>
        </motion.div>
      </motion.div>
      <span className="cinema-side-note">TORANAGALLU — BELLARY — INDIA</span>
    </section>

    <section className="cinema-manifesto" id="manifesto">
      <div className="cinema-section-meta"><span>01 — THE STUDIO</span><span>MORE THAN WHAT MEETS THE EYE</span></div>
      <div className="manifesto-grid">
        <Reveal><span className="cinema-kicker dark">A MOMENT, PRESERVED</span><h2>Not just how<br/>it <em>looked.</em><br/>How it <em>felt.</em></h2></Reveal>
        <Reveal delay={.15} className="manifesto-copy"><p className="manifesto-lead">The best photographs take you back. To the light, the laughter, the heartbeat of a moment.</p><p>Yaseen Studio is a photography studio in Toranagallu, Bellary. We bring care, attention and a love for visual storytelling to every frame — from celebrations to portraits and creative shoots.</p><a className="cinema-text-link" href="/about">DISCOVER THE STUDIO <ArrowUpRight size={16}/></a></Reveal>
      </div>
    </section>

    <FilmReel />

    <section className="cinema-stories" id="stories">
      <div className="cinema-section-meta"><span>02 — SELECTED STORIES</span><span>EVERY FRAME HAS A FEELING</span></div>
      <div className="stories-heading"><Reveal><h2>Seen through<br/><em>our eyes.</em></h2></Reveal><Reveal delay={.12}><p>A collection of moments, moods and memories.<br/>A glimpse of the stories we love to tell.</p></Reveal></div>
      <div className="stories-grid">{stories.map((story, i) => <motion.article className={"cinema-story " + story.shape} key={story.no} initial={reduced ? false : { opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: 1, delay: i * .1, ease: [.2, .7, .2, 1] }}><div className="cinema-story-image"><motion.img src={story.src} alt={story.name} whileHover={reduced ? undefined : { scale: 1.055 }} transition={{ duration: 1.1, ease: "easeOut" }}/><span className="story-number">{story.no}</span><span className="story-open"><ArrowUpRight/></span></div><div className="cinema-story-caption"><span>{story.kind}</span><h3>{story.name}</h3></div></motion.article>)}</div>
      <p className="cinema-stock-note">VISUAL PLACEHOLDERS · TEMPORARY STOCK IMAGERY, TO BE REPLACED WITH YASEEN STUDIO’S ORIGINAL WORK</p>
    </section>

    <ScrollGallery />

    <section className="cinema-interlude"><div className="interlude-backdrop"/><Reveal className="interlude-copy"><span className="cinema-kicker">THE WAY WE SEE IT</span><h2>Some things<br/>are too beautiful<br/><em>to happen only once.</em></h2><p>Hold on to the feeling. Come back to the moment.</p></Reveal><span className="interlude-index">YS — 2026</span></section>

    <section className="cinema-services" id="services">
      <div className="cinema-section-meta"><span>03 — WHAT WE CREATE</span><span>THE RIGHT FRAME FOR YOUR STORY</span></div>
      <div className="services-cinema-grid"><Reveal><span className="cinema-kicker dark">OUR SERVICES</span><h2>Made around<br/><em>your moment.</em></h2><p>From the first conversation to the final frame, let’s make something worth keeping.</p><a className="cinema-text-link" href="/services">EXPLORE ALL SERVICES <ArrowUpRight size={16}/></a></Reveal><div className="cinema-service-list">{services.map(([n, title, desc]) => <a href="/services" className="cinema-service-row" key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight className="service-arrow"/></a>)}</div></div>
    </section>

    <section className="cinema-quote"><Reveal><span className="cinema-kicker">A THOUGHT TO KEEP</span><h2>“The moment passes.<br/><em>The feeling stays.”</em></h2><span className="quote-signature">YASEEN STUDIO · VISUAL STORIES</span></Reveal></section>

    <section className="cinema-visit">
      <div className="cinema-section-meta"><span>04 — COME SAY HELLO</span><span>ROOTED IN TORANAGALLU</span></div>
      <div className="visit-grid"><Reveal><span className="cinema-kicker dark">THE STUDIO</span><h2>Local roots.<br/><em>Lasting memories.</em></h2><p>Yaseen Studio, Toranagallu, Bellary, Karnataka, India.</p><a className="cinema-text-link" href="https://www.justdial.com/Bellary/Yaseen-Studio-Toranagallu/9999P8392-8392-230910163722-W1F3_BZDET" target="_blank" rel="noreferrer">VIEW BUSINESS LISTING <ArrowUpRight size={16}/></a></Reveal><div className="visit-facts"><div><span>LISTED RATING</span><strong>5.0 <i>★</i></strong><p>17 ratings on Justdial</p></div><div><span>STUDIO HOURS</span><strong>9 am — 9 pm</strong><p>Monday to Sunday</p></div><div><span>BOOKINGS</span><strong>WhatsApp</strong><p>+91 81052 01654</p></div></div></div>
    </section>

    <section className="cinema-faq">
      <div className="cinema-section-meta"><span>05 — GOOD TO KNOW</span><span>BEFORE WE BEGIN</span></div><div className="faq-cinema-grid"><Reveal><h2>A few things<br/><em>you may wonder.</em></h2></Reveal><div className="cinema-faq-list"><details><summary>When can I visit the studio?</summary><p>Listed business hours are Monday to Sunday, 9:00 am to 9:00 pm. Please message before travelling to confirm availability.</p></details><details><summary>Can you retouch or Photoshop my pictures?</summary><p>Share your photo and editing requirements. The studio can confirm what is possible and any applicable charges.</p></details><details><summary>Can I receive the final pictures digitally?</summary><p>Delivery options vary by project. Please confirm the available format and method when enquiring.</p></details><details><summary>Can you travel to my event venue?</summary><p>Venue and outdoor coverage depend on the date, location and requirements. Contact the studio to confirm availability.</p></details></div></div>
    </section>

    <section className="cinema-contact" id="contact"><div className="cinema-contact-bg"/><div className="cinema-contact-content"><Reveal><span className="cinema-kicker">06 — YOUR STORY STARTS HERE</span><h2>What’s your<br/><em>moment?</em></h2><p>Tell us what you’re dreaming of. We’d love to hear your story.</p><a href={wa} target="_blank" rel="noreferrer" className="cinema-contact-button"><MessageCircle size={18}/> START A WHATSAPP ENQUIRY <ArrowUpRight size={17}/></a></Reveal><div className="cinema-contact-bottom"><span>TORANAGALLU · BELLARY · KARNATAKA</span><span>+91 81052 01654</span></div></div></section>
    <footer className="cinema-footer">
      <div className="cinema-footer-main">
        <a className="cinema-brand" href="#top"><span className="cinema-monogram">Y.</span><span>YASEEN <i>STUDIO</i></span></a>
        <span className="cinema-footer-motto">MADE TO REMEMBER.</span>
        <nav aria-label="Footer navigation"><a href="/about">ABOUT</a><a href="/stories">STORIES</a><a href="/films">FILMS</a><a href="/services">SERVICES</a><a href="/contact">CONTACT</a><a href="/ai-photo-studio">AI STUDIO</a></nav>
      </div>
      <div className="cinema-footer-details">
        <div><span>STUDIO NAME</span><strong>Yaseen Studio</strong></div>
        <div><span>PHONE / WHATSAPP</span><a href="tel:+918105201654">+91 81052 01654</a></div>
        <div><span>STUDIO ADDRESS</span><strong>Toranagallu, Bellary, Karnataka, India</strong></div>
      </div>
      <div className="cinema-footer-bottom"><span>© YASEEN STUDIO · TORANAGALLU</span><span>PHOTOGRAPHY · FILM · FEELING</span></div>
    </footer>
    <a className="cinema-floating-wa" href={wa} target="_blank" rel="noreferrer" aria-label="Book on WhatsApp"><MessageCircle/></a>
  </main>;
}
