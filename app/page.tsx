"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Camera, Instagram, Menu, MessageCircle, MoveUpRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ImmersiveHero from "./components/immersive-hero";

const photos = [
  { src: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1100&q=85", title: "The wedding story", type: "WEDDINGS", shape: "tall" },
  { src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85", title: "Portraits with soul", type: "PORTRAITS", shape: "wide" },
  { src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85", title: "A day to remember", type: "CELEBRATIONS", shape: "wide" },
  { src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1000&q=85", title: "Quiet confidence", type: "PORTRAITS", shape: "tall" },
];

const services = [
  ["01", "Wedding photography", "Honest, heartfelt storytelling for the day you’ll remember forever."],
  ["02", "Portrait sessions", "Beautifully directed portraits that feel unmistakably you."],
  ["03", "Events & celebrations", "The people, the details, and every moment in between."],
  ["04", "Creative shoots", "Concept-led imagery, crafted with care and imagination."],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement | null>(null);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothCursorX = useSpring(cursorX, { stiffness: 500, damping: 38, mass: 0.35 });
  const smoothCursorY = useSpring(cursorY, { stiffness: 500, damping: 38, mass: 0.35 });
  const { scrollYProgress } = useScroll();
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroImageY = useTransform(heroProgress, [0, 1], [0, 145]);
  const heroImageScale = useTransform(heroProgress, [0, 1], [1.02, 1.14]);
  useEffect(() => {
    if (reduceMotion || window.matchMedia("(pointer: coarse)").matches) return;
    const move = (event: PointerEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [cursorX, cursorY, reduceMotion]);
  const wa = "https://wa.me/918105201654?text=" + encodeURIComponent("Hello Yaseen Studio! I'd like to enquire about a photoshoot.");
  const nav = [["Story", "#story"], ["Work", "#work"], ["Services", "#services"], ["Packages", "#pricing"], ["AI Studio", "/ai-photo-studio"], ["Contact", "#contact"]];
  return (
    <main id="top" className="motion-site">\n      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />\n      {!reduceMotion && <motion.div className="studio-cursor" style={{ x: smoothCursorX, y: smoothCursorY }}><span /></motion.div>}
      <div className="topline"><span>TORANAGALLU · BELLARY</span><span>EST. WITH PASSION</span><span>PHOTOGRAPHY / FILM</span></div>
      <header className="nav-wrap">
        <a className="brand" href="#"><span className="brand-mark">Y.</span><span>YASEEN <i>STUDIO</i></span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
        <a className="nav-cta" href={wa} target="_blank" rel="noreferrer">LET’S TALK <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero" ref={heroRef}>
        <motion.div className="hero-image" style={reduceMotion ? undefined : { y: heroImageY, scale: heroImageScale }} />
        <div className="hero-shade" />
        <ImmersiveHero />
        <div className="hero-content">
          <motion.p className="eyebrow light" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>TORANAGALLU · BELLARY · INDIA</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .12 }}>Moments<br/><em>made</em> eternal.</motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65, duration: .8 }}>
            <p>A studio for the stories<br/>you never want to forget.</p>
            <a href="#work" className="round-link" aria-label="Explore our work"><ArrowDown size={20}/></a>
            <span className="hero-index">01 — 04<br/>PHOTOGRAPHY · FILM · FEELING</span>
          </motion.div>
        </div>
        <div className="hero-vertical">YASEEN STUDIO · VISUAL STORYTELLING</div>
      </section>

      <div className="motion-marquee" aria-hidden="true"><div className="motion-marquee-track"><span>HONEST STORIES</span><b>✳</b><span>TIMELESS FRAMES</span><b>✳</b><span>REAL EMOTION</span><b>✳</b><span>HONEST STORIES</span><b>✳</b><span>TIMELESS FRAMES</span><b>✳</b></div></div>\n      <section className="intro section-pad" id="story">
        <div className="section-kicker"><span>01 / THE STUDIO</span><span>MORE THAN A PICTURE</span></div>
        <div className="intro-grid">
          <h2>A moment is<br/>temporary.<br/><em>A photograph isn’t.</em></h2>
          <div className="intro-copy"><p className="lead">Some moments deserve more than a memory. They deserve to be seen, felt, and lived again.</p><p>At Yaseen Studio, we bring an eye for detail and a love for honest storytelling to every frame. From once-in-a-lifetime celebrations to the everyday magic of a portrait, we make photographs that stay with you.</p><a className="text-link" href="#contact">GET TO KNOW US <MoveUpRight size={16}/></a></div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-kicker"><span>02 / SELECTED STORIES</span><span>MADE TO BE REMEMBERED</span></div>
        <div className="work-heading"><h2>The art of<br/><em>being remembered.</em></h2><p>Every frame has a feeling.<br/>Here are a few of ours.</p></div>
        <div className="photo-grid">{photos.map((photo, i) => <motion.article className={"photo-card " + photo.shape} key={photo.title} initial={reduceMotion ? false : { opacity: 0, y: 55, rotate: i % 2 ? 1.5 : -1.5 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .9, delay: i * .12, ease: [0.22, 1, 0.36, 1] }}><motion.div className="photo-frame" whileHover={reduceMotion ? undefined : { scale: 0.985 }} transition={{ duration: .45, ease: "easeOut" }}><img src={photo.src} alt={photo.title}/><span className="photo-arrow"><ArrowUpRight/></span><span className="photo-index">0{i + 1} / 04</span></motion.div><div className="photo-caption"><span>{photo.type}</span><h3>{photo.title}</h3></div></motion.article>)}</div>
        <p className="image-note">IMAGE PLACEHOLDERS · REPLACE WITH YASEEN STUDIO’S ORIGINAL PHOTOGRAPHY</p>
      </section>

      <section className="statement"><motion.div className="statement-inner" initial={reduceMotion ? false : { opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ duration: .9, ease: [0.22, 1, 0.36, 1] }}><span className="eyebrow">THE YASEEN STUDIO APPROACH</span><h2>Real people.<br/><em>Unforgettable</em> moments.</h2><p>Because the best photographs don’t feel posed. They feel like life.</p></motion.div><span className="statement-orbit">YS · YS · YS · YS · YS ·</span></section>

      <section className="services section-pad" id="services">
        <div className="section-kicker"><span>03 / WHAT WE DO</span><span>MADE WITH INTENTION</span></div>
        <div className="services-layout"><h2>Let’s make<br/><em>something</em><br/>beautiful.</h2><div className="service-list">{services.map(([n, title, desc]) => <a className="service-row" key={n} href={n === "01" ? "/services/bridal-photography" : n === "02" ? "/services/wedding-shoot" : n === "03" ? "/services/newborn-shoot" : "https://wa.me/918105201654?text=Hello%20Yaseen%20Studio%2C%20I%20have%20a%20custom%20photography%20enquiry."}><span className="service-number">{n}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight className="service-arrow"/></a>)}</div></div>
      </section>


      <section className="pricing section-pad" id="pricing">
        <div className="section-kicker"><span>04 / BOOK YOUR SESSION</span><span>MADE AROUND YOUR MOMENT</span></div>
        <div className="work-heading"><h2>The right frame<br/><em>starts with a chat.</em></h2><p>Every celebration and creative brief is different. Tell us what you have in mind and we’ll help shape the right session.</p></div>
        <div className="pricing-grid">
          <article className="pricing-card"><span>01 / CELEBRATE</span><h3>Wedding & Events</h3><p>Thoughtful coverage for weddings, family celebrations and special days.</p><a className="text-link" href={wa} target="_blank" rel="noreferrer">ASK ABOUT EVENT COVERAGE <ArrowUpRight size={16}/></a></article>
          <article className="pricing-card"><span>02 / BE SEEN</span><h3>Portrait Sessions</h3><p>Personal portraits, couple sessions and professional profile photography.</p><a className="text-link" href={wa} target="_blank" rel="noreferrer">ASK ABOUT PORTRAITS <ArrowUpRight size={16}/></a></article>
          <article className="pricing-card"><span>03 / CREATE</span><h3>Creative & Custom</h3><p>Concept-led shoots and custom photography for your ideas and occasions.</p><a className="text-link" href={wa} target="_blank" rel="noreferrer">PLAN A CUSTOM SHOOT <ArrowUpRight size={16}/></a></article>
        </div>
        <p className="image-note">PACKAGES AND QUOTES ARE CONFIRMED DIRECTLY WITH THE STUDIO.</p>
      </section>


      <section className="business-facts section-pad" id="visit">
        <div className="section-kicker"><span>VISIT THE STUDIO</span><span>TORANAGALLU · BELLARY</span></div>
        <div className="facts-grid">
          <div><span className="eyebrow">JUSTDIAL LISTING</span><h2>5.0 <span className="star">★</span></h2><p>17 ratings shown on the business listing.</p></div>
          <div><span className="eyebrow">OPEN EVERY DAY</span><h3>Monday – Sunday</h3><p className="hours-large">9:00 am – 9:00 pm</p><p>For event bookings and outdoor shoots, please enquire in advance.</p></div>
          <div><span className="eyebrow">FIND US</span><h3>Yaseen Studio</h3><p>Toranagallu, Bellary, Karnataka, India</p><a className="text-link" href="https://www.justdial.com/Bellary/Yaseen-Studio-Toranagallu/9999P8392-8392-230910163722-W1F3_BZDET" target="_blank" rel="noreferrer">VIEW BUSINESS LISTING <ArrowUpRight size={16}/></a></div>
        </div>
      </section>
      <section className="faq-section section-pad" id="faq">
        <div className="section-kicker"><span>GOOD TO KNOW</span><span>FREQUENTLY ASKED QUESTIONS</span></div>
        <div className="faq-layout"><h2>Before you<br/><em>step into frame.</em></h2><div className="faq-list">
          <details><summary>When can I visit Yaseen Studio?</summary><p>The listed business hours are Monday to Sunday, 9:00 am to 9:00 pm. Please message before travelling to confirm availability.</p></details>
          <details><summary>Can you retouch or Photoshop my pictures?</summary><p>Share your photo and explain the edits you need. The studio can confirm what is possible and any applicable charges before work begins.</p></details>
          <details><summary>Can I receive my final pictures digitally?</summary><p>Digital delivery options can vary by project. Please confirm the available format and delivery method when you enquire.</p></details>
          <details><summary>Can the photography team travel to my event venue?</summary><p>Venue and outdoor coverage may be possible depending on the date, location and requirements. Contact the studio to confirm availability.</p></details>
          <details><summary>How do I enquire or book?</summary><p>Use the WhatsApp booking link on this website. Share your event date, location and the type of photography you need.</p></details>
        </div></div>
      </section>
\n      <section className="contact" id="contact"><div className="contact-bg"/><div className="contact-content"><span className="eyebrow light">05 / YOUR STORY STARTS HERE</span><h2>Have a moment<br/>in mind? <em>Let’s frame it.</em></h2><p>Tell us what you’re dreaming of. We’d love to hear from you.</p><a href={wa} target="_blank" rel="noreferrer" className="contact-button"><MessageCircle size={18}/> CHAT WITH US ON WHATSAPP <ArrowUpRight size={17}/></a><div className="contact-meta"><span>TORANAGALLU, BELLARY</span><span>AVAILABLE FOR BOOKINGS</span></div></div></section>
      <footer className="footer" ><a className="brand footer-brand" href="#"><span className="brand-mark">Y.</span><span>YASEEN <i>STUDIO</i></span></a><span>MADE TO REMEMBER. MADE IN TORANAGALLU.</span><a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({top:0,behavior:"smooth"}); }}>BACK TO TOP ↑</a><span className="copyright">© {new Date().getFullYear()} YASEEN STUDIO</span></footer>
      <a className="floating-wa" href={wa} target="_blank" rel="noreferrer" aria-label="Book on WhatsApp"><MessageCircle size={21}/></a>
    </main>
  );
}
