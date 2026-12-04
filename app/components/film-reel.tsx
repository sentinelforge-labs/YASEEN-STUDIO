"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Maximize2, Minimize2, Pause, Play, Volume2, VolumeX } from "lucide-react";
import RibbonWorld from "./ribbon-world";

const reelUrl = process.env.NEXT_PUBLIC_STUDIO_REEL_URL || "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
const isTemporaryReel = !process.env.NEXT_PUBLIC_STUDIO_REEL_URL;

export default function FilmReel() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [manualExpand, setManualExpand] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 75, damping: 24, mass: .32 });
  const expansion = useMotionValue(0);
  useEffect(() => {
    const update = (value: number) => expansion.set(Math.max(value, manualExpand ? 1 : 0));
    update(smoothProgress.get());
    return smoothProgress.on("change", update);
  }, [smoothProgress, expansion, manualExpand]);
  const cardWidth = useTransform(expansion, (value) => {
    const width = typeof window === "undefined" ? 1000 : window.innerWidth;
    return `${Math.min(width * .76, 1040) + (width - Math.min(width * .76, 1040)) * value}px`;
  });
  const cardHeight = useTransform(expansion, (value) => {
    const height = typeof window === "undefined" ? 560 : window.innerHeight;
    const width = typeof window === "undefined" ? 1000 : window.innerWidth;
    const start = Math.min(width * .4275, height * .7);
    return `${start + (height - start) * value}px`;
  });
  const radius = useTransform(expansion, (value) => `${28 * (1 - value)}px`);
  const titleY = useTransform(expansion, [0, 1], ["0%", "34%"]);
  const headingOpacity = useTransform(expansion, [0, .38, .72], [1, .82, 0]);
  const headingY = useTransform(expansion, [0, 1], ["0%", "-18%"]);
  const titleOpacity = useTransform(expansion, [0, .58, .9], [1, .7, 0]);

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) {
      setManualExpand(true);
      return;
    }
    if (video.paused) {
      setManualExpand(true);
      try { await video.play(); } catch { setPlaying(false); }
    } else {
      video.pause();
    }
  };
  const toggleMute = () => {
    const next = !muted;
    if (videoRef.current) videoRef.current.muted = next;
    setMuted(next);
  };
  const toggleExpand = () => setManualExpand((value) => !value);

  return <section ref={sectionRef} className="film-reel-section" id="film" aria-label="Yaseen Studio showreel">
    <div className="film-reel-sticky">
      <div className="film-reel-top"><span>YASEEN STUDIO / VISUAL STORIES</span><span>PHOTOGRAPHY · FILM · MEMORY</span></div>
      <RibbonWorld progress={reduced ? undefined : expansion}/>
      <motion.div className="film-reel-heading" style={reduced ? undefined : { y: headingY, opacity: headingOpacity }} aria-label="The Art of Noticing">
        <span>THE ART</span>
        <span>OF <em>NOTICING.</em></span>
      </motion.div>
      <motion.div className="film-reel-giant-type" style={reduced ? undefined : { y: titleY, opacity: titleOpacity }}>PLAY REEL</motion.div>
      <motion.div className="film-reel-card" style={reduced ? undefined : { width: cardWidth, height: cardHeight, borderRadius: radius }}>
        <video ref={videoRef} className="film-reel-video" src={reelUrl} poster="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=2000&q=85" muted={muted} loop playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}/>
        <div className="film-reel-shade"/>
        <div className="film-reel-overlay">
          <span>{isTemporaryReel ? "YASEEN STUDIO / TEMPORARY SHOWREEL" : "YASEEN STUDIO / ORIGINAL FILM"}</span>
          <h2>Some moments<br/><em>deserve to move.</em></h2>
          <p>Wedding films · Celebrations · Stories in motion</p>
          <a href="https://wa.me/918105201654?text=Hello%20Yaseen%20Studio!%20I%20would%20like%20to%20enquire%20about%20video%20and%20cinematography%20services.">ENQUIRE ABOUT FILMS <ArrowUpRight size={16}/></a>
        </div>
        <div className="film-reel-controls" aria-label="Film playback controls">
          <button type="button" onClick={togglePlayback} aria-label={playing ? "Pause reel" : reelUrl ? "Play reel" : "Expand reel preview"}>{playing ? <Pause size={16}/> : reelUrl ? <Play size={16}/> : <Maximize2 size={16}/>}<span>{playing ? "PAUSE" : "PLAY REEL"}</span></button>
          <button type="button" onClick={toggleMute} aria-label={muted ? "Unmute reel" : "Mute reel"}>{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>}<span>{muted ? "MUTED" : "SOUND ON"}</span></button>
          <button type="button" onClick={toggleExpand} aria-label={manualExpand ? "Return to scroll size" : "Expand showreel"}>{manualExpand ? <Minimize2 size={16}/> : <Maximize2 size={16}/>}<span>{manualExpand ? "CLOSE VIEW" : "EXPAND"}</span></button>
        </div>
        {isTemporaryReel && <span className="film-reel-setup-note">TEMPORARY DEMO VIDEO · REPLACE WITH YASEEN STUDIO MP4</span>}
      </motion.div>
      <div className="film-reel-scroll-cue"><span>SCROLL TO EXPAND</span><i/></div>
      <div className="film-reel-bottom"><span>PHOTOGRAPHY IS A MOMENT.</span><span>{isTemporaryReel ? "TEMPORARY FOOTAGE · REPLACE ANYTIME." : "ORIGINAL STUDIO FILM."}</span></div>
    </div>
  </section>;
}
