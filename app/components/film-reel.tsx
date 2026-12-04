"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Play, Volume2, VolumeX } from "lucide-react";

const reelUrl = process.env.NEXT_PUBLIC_STUDIO_REEL_URL;

export default function FilmReel() {
  const video = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  return <section className="film-reel-section" id="film">
    <div className="film-reel-top"><span>03 / MOTION & MEMORY</span><span>THE STUDIO FILM</span></div>
    <div className="film-reel-stage">
      {reelUrl ? <video ref={video} className="film-reel-video" src={reelUrl} poster="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85" autoPlay muted={muted} loop playsInline controls /> : <div className="film-reel-poster" />}
      <div className="film-reel-overlay"><span>YASEEN STUDIO PRESENTS</span><h2>Some moments<br/><em>deserve to move.</em></h2><p>Wedding films · Celebrations · Stories in motion</p>{!reelUrl && <a href="https://wa.me/918105201654?text=Hello%20Yaseen%20Studio!%20I%20would%20like%20to%20enquire%20about%20video%20and%20cinematography%20services.">ENQUIRE ABOUT FILMS <ArrowUpRight size={16}/></a>}</div>
      {reelUrl && <button className="film-mute" onClick={()=>{setMuted(!muted);if(video.current)video.current.muted=!muted;}} aria-label={muted?"Unmute film":"Mute film"}>{muted?<VolumeX/>:<Volume2/>}</button>}
    </div>
    <div className="film-reel-bottom"><span>PHOTOGRAPHY IS A MOMENT.</span><span>FILM LETS IT BREATHE.</span></div>
  </section>;
}
