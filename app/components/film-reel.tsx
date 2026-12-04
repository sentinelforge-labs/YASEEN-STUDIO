"use client";

import { ArrowUpRight } from "lucide-react";

const reelUrl = process.env.NEXT_PUBLIC_STUDIO_REEL_URL;
const demoFilm = "https://www.youtube-nocookie.com/embed/hRaefriN7GA?autoplay=1&mute=1&loop=1&playlist=hRaefriN7GA&controls=0&modestbranding=1&rel=0";

export default function FilmReel() {
  return <section className="film-reel-section" id="film">
    <div className="film-reel-top"><span>03 / MOTION & MEMORY</span><span>THE STUDIO FILM</span></div>
    <div className="film-reel-stage">
      {reelUrl
        ? <video className="film-reel-video" src={reelUrl} poster="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85" autoPlay muted loop playsInline controls />
        : <iframe className="film-reel-embed" src={demoFilm} title="Temporary wedding stock footage preview" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
      <div className="film-reel-overlay"><span>{reelUrl ? "YASEEN STUDIO FILM" : "TEMPORARY STOCK FILM PREVIEW"}</span><h2>Some moments<br/><em>deserve to move.</em></h2><p>Wedding films · Celebrations · Stories in motion</p><a href="https://wa.me/918105201654?text=Hello%20Yaseen%20Studio!%20I%20would%20like%20to%20enquire%20about%20video%20and%20cinematography%20services.">ENQUIRE ABOUT FILMS <ArrowUpRight size={16}/></a></div>
    </div>
    <div className="film-reel-bottom"><span>PHOTOGRAPHY IS A MOMENT.</span><span>{reelUrl ? "FILM LETS IT BREATHE." : "DEMO FOOTAGE · REPLACE ANYTIME"}</span></div>
  </section>;
}
