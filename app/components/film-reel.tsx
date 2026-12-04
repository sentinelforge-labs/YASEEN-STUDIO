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
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 180, damping: 22, mass: .25 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 180, damping: 22, mass: .25 });
  const cardRotateY = useTransform(smoothPointerX, [-1, 1], [-3.2, 3.2]);
  const cardRotateX = useTransform(smoothPointerY, [-1, 1], [2.4, -2.4]);
  const cardScale = useMotionValue(1);
  const smoothCardScale = useSpring(cardScale, { stiffness: 180, damping: 18 });
  const handleCardPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - .5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - .5) * 2);
  };
  const resetCardPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
    cardScale.set(1);
  };
  useEffect(() => {
    const update = (value: number) => expansion.set(Math.max(value, manualExpand ? 1 : 0));
    update(smoothProgress.get());
    return smoothProgress.on("change", update);
  }, [smoothProgress, expansion, manualExpand]);
  const cardWidth = useTransform(expansion, (value) => {
    const width = typeof window === "undefined" ? 1440 : window.innerWidth;
    const compact = width <= 812 ? width * .88 : (width * .9 - 11 * width * .02) * (5 / 12) + 4 * width * .02;
    return `${compact + (width - compact) * value}px`;
  });
  const cardHeight = useTransform(expansion, (value) => {
    const height = typeof window === "undefined" ? 900 : window.innerHeight;
    const width = typeof window === "undefined" ? 1440 : window.innerWidth;
    const compact = width <= 812 ? width * .495 : ((width * .9 - 11 * width * .02) * (5 / 12) + 4 * width * .02) * .5625;
    return `${compact + (height - compact) * value}px`;
  });
  const radius = useTransform(expansion, (value) => `${28 * (1 - value)}px`);
  const cardLeft = useTransform(expansion, (value) => {
    const width = typeof window === "undefined" ? 1440 : window.innerWidth;
    return `${(width <= 812 ? 6 : 5) * (1 - value)}vw`;
  });
  const titleY = useTransform(expansion, [0, 1], ["0%", "34%"]);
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
      <motion.div className="film-reel-giant-type" style={reduced ? undefined : { y: titleY, opacity: titleOpacity }}>PLAY REEL</motion.div>
      <motion.div className="film-reel-card" onPointerMove={handleCardPointerMove} onPointerEnter={() => cardScale.set(1.025)} onPointerLeave={resetCardPointer} style={reduced ? undefined : { width: cardWidth, height: cardHeight, left: cardLeft, y: "-50%", rotateX: cardRotateX, rotateY: cardRotateY, scale: smoothCardScale, borderRadius: radius }}>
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
