"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

export default function CinemaScrollProgress() {
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress,{stiffness:100,damping:28,restDelta:.001});
  const reduced = useReducedMotion();
  return <motion.div className="cinema-global-progress" style={reduced?{scaleX:scrollYProgress,transformOrigin:"left"}:{scaleX:smooth,transformOrigin:"left"}} aria-hidden="true"/>;
}
