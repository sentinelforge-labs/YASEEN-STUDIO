"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Play, Pause, Volume2, VolumeX } from "lucide-react";

const reelUrl = process.env.NEXT_PUBLIC_STUDIO_REEL_URL;
const demoFilm = "https://www.youtube-nocookie.com/embed/hRaefriN7GA?autoplay=0&mute=1&controls=0&modestbranding=1&rel=0&enablejsapi=1";

export default function FilmReel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const sendYoutube = (func: "playVideo" | "pauseVideo" | "mute" | "unMute") => {
    iframeRef.current?.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
  };
  const togglePlayback = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) void videoRef.current.play();
      else videoRef.current.pause();
    } else sendYoutube(playing ? "pauseVideo" : "playVideo");
    setPlaying(!playing);
  };
  const toggleMute = () => {
    const next = !muted;
    if (videoRef.current) videoRef.current.muted = next;
    else sendYoutube(next ? "mute" : "unMute");
    setMuted(next);
  };

  return <section className="film-reel-section" id="film">
    <div className="film-reel-top"><span>03 / MOTION & MEMORY</span><span>THE STUDIO FILM</span></div>
    <div className="film-reel-stage">
      {reelUrl
        ? <video ref={videoRef} className="film-reel-video" src={reelUrl} poster="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85" muted={muted} loop playsInline onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        : <iframe ref={iframeRef} className="film-reel-embed" src={demoFilm} title="Temporary wedding stock footage preview" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />}
      <div className="film-reel-overlay"><span>{reelUrl ? "YASEEN STUDIO FILM" : "TEMPORARY STOCK FILM PREVIEW"}</span><h2>Some moments<br/><em>deserve to move.</em></h2><p>Wedding films · Celebrations · Stories in motion</p><a href="https://wa.me/918105201654?text=Hello%20Yaseen%20Studio!%20I%20would%20like%20to%20enquire%20about%20video%20and%20cinematography%20services.">ENQUIRE ABOUT FILMS <ArrowUpRight size={16}/></a></div>
      <div className="film-reel-controls" aria-label="Film playback controls">
        <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause reel" : "Play reel"}>{playing ? <Pause size={16}/> : <Play size={16}/>}<span>{playing ? "PAUSE" : "PLAY REEL"}</span></button>
        <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute reel" : "Mute reel"}>{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>}<span>{muted ? "MUTED" : "SOUND ON"}</span></button>
      </div>
    </div>
    <div className="film-reel-bottom"><span>PHOTOGRAPHY IS A MOMENT.</span><span>{reelUrl ? "FILM LETS IT BREATHE." : "DEMO FOOTAGE · REPLACE ANYTIME"}</span></div>
  </section>;
}
