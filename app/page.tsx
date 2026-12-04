"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Camera, Instagram, Menu, MessageCircle, MoveUpRight, X } from "lucide-react";
import { useState } from "react";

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
  const wa = "https://wa.me/918105201654?text=" + encodeURIComponent("Hello Yaseen Studio! I'd like to enquire about a photoshoot.");
  const nav = [["Story", "#story"], ["Work", "#work"], ["Services", "#services"], ["Packages", "#pricing"], ["AI Studio", "/ai-photo-studio"], ["Contact", "#contact"]];
  return (
    <main id="top">
      <div className="topline"><span>TORANAGALLU · BELLARY</span><span>EST. WITH PASSION</span><span>PHOTOGRAPHY / FILM</span></div>
      <header className="nav-wrap">
        <a className="brand" href="#"><span className="brand-mark">Y.</span><span>YASEEN <i>STUDIO</i></span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
        <a className="nav-cta" href={wa} target="_blank" rel="noreferrer">LET’S TALK <ArrowUpRight size={15}/></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <motion.p className="eyebrow light" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }}>PHOTOGRAPHY THAT FEELS LIKE YOU</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, delay: .12 }}>Life happens.<br/><em>We make it</em><br/>last forever.</motion.h1>
          <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .65, duration: .8 }}>
            <p>Thoughtful frames. Real emotion.<br/>Stories worth coming back to.</p>
            <a href="#work" className="round-link" aria-label="Explore our work"><ArrowDown size={20}/></a>
            <span className="hero-index">01 — 04<br/>THE ART OF REMEMBERING</span>
          </motion.div>
        </div>
        <div className="hero-vertical">YASEEN STUDIO · VISUAL STORYTELLING</div>
      </section>

      <section className="intro section-pad" id="story">
        <div className="section-kicker"><span>01 / THE STUDIO</span><span>MORE THAN A PICTURE</span></div>
        <div className="intro-grid">
          <h2>We don’t just<br/>take pictures.<br/><em>We keep feelings.</em></h2>
          <div className="intro-copy"><p className="lead">Some moments deserve more than a memory. They deserve to be seen, felt, and lived again.</p><p>At Yaseen Studio, we bring an eye for detail and a love for honest storytelling to every frame. From once-in-a-lifetime celebrations to the everyday magic of a portrait, we make photographs that stay with you.</p><a className="text-link" href="#contact">GET TO KNOW US <MoveUpRight size={16}/></a></div>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-kicker"><span>02 / SELECTED STORIES</span><span>MADE TO BE REMEMBERED</span></div>
        <div className="work-heading"><h2>A little glimpse<br/><em>of our world.</em></h2><p>Every frame has a feeling.<br/>Here are a few of ours.</p></div>
        <div className="photo-grid">{photos.map((photo, i) => <motion.article className={"photo-card " + photo.shape} key={photo.title} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .7, delay: i * .08 }}><div className="photo-frame"><img src={photo.src} alt={photo.title}/><span className="photo-arrow"><ArrowUpRight/></span></div><div className="photo-caption"><span>{photo.type}</span><h3>{photo.title}</h3></div></motion.article>)}</div>
        <p className="image-note">IMAGE PLACEHOLDERS · REPLACE WITH YASEEN STUDIO’S ORIGINAL PHOTOGRAPHY</p>
      </section>

      <section className="statement"><div className="statement-inner"><span className="eyebrow">THE YASEEN STUDIO APPROACH</span><h2>Real people.<br/><em>Unforgettable</em> moments.</h2><p>Because the best photographs don’t feel posed. They feel like life.</p></div><span className="statement-orbit">YS · YS · YS · YS · YS ·</span></section>

      <section className="services section-pad" id="services">
        <div className="section-kicker"><span>03 / WHAT WE DO</span><span>MADE WITH INTENTION</span></div>
        <div className="services-layout"><h2>Let’s make<br/><em>something</em><br/>beautiful.</h2><div className="service-list">{services.map(([n, title, desc]) => <div className="service-row" key={n}><span className="service-number">{n}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight className="service-arrow"/></div>)}</div></div>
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

      <section className="contact" id="contact"><div className="contact-bg"/><div className="contact-content"><span className="eyebrow light">05 / YOUR STORY STARTS HERE</span><h2>Have a moment<br/>in mind? <em>Let’s frame it.</em></h2><p>Tell us what you’re dreaming of. We’d love to hear from you.</p><a href={wa} target="_blank" rel="noreferrer" className="contact-button"><MessageCircle size={18}/> CHAT WITH US ON WHATSAPP <ArrowUpRight size={17}/></a><div className="contact-meta"><span>TORANAGALLU, BELLARY</span><span>AVAILABLE FOR BOOKINGS</span></div></div></section>
      <footer className="footer" ><a className="brand footer-brand" href="#"><span className="brand-mark">Y.</span><span>YASEEN <i>STUDIO</i></span></a><span>MADE TO REMEMBER. MADE IN TORANAGALLU.</span><a href="#top" onClick={(e) => { e.preventDefault(); window.scrollTo({top:0,behavior:"smooth"}); }}>BACK TO TOP ↑</a><span className="copyright">© {new Date().getFullYear()} YASEEN STUDIO</span></footer>
      <a className="floating-wa" href={wa} target="_blank" rel="noreferrer" aria-label="Book on WhatsApp"><MessageCircle size={21}/></a>
    </main>
  );
}
