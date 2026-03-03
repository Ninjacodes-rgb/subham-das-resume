import { motion as Motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <Motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-1 bg-cyan-400 origin-left z-50"
    />
  );
}