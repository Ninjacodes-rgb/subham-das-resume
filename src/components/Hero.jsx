import { motion as Motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";
import { Typewriter } from "react-simple-typewriter";
import { useEffect, useState } from "react";

export default function Hero() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  // Cursor glow effect
  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <section className="relative flex flex-col items-center justify-center h-screen text-center px-6 overflow-hidden">

      {/* Cursor Glow */}
      <div
        className="pointer-events-none fixed w-72 h-72 bg-cape-red/20 rounded-full blur-3xl transition-transform duration-150"
        style={{
          transform: `translate(${position.x - 0}px, ${position.y - 0}px)`
        }}
      />

      {/* Hero Content */}
     <Motion.h1
  initial={{ opacity: 0, y: 80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-7xl md:text-8xl font-extrabold liquid-text drop-shadow-2xl"
>
  Subham Das
</Motion.h1>

      <p className="mt-8 text-2xl text-gray-300 font-light">
        <Typewriter
          words={[
            "Full Stack Developer",
            "MERN Specialist",
            "AI Enthusiast",
            "Building Scalable Systems"
          ]}
          loop
          cursor
          cursorStyle="|"
          typeSpeed={70}
          deleteSpeed={40}
          delaySpeed={1500}
        />
      </p>

      <div className="flex gap-8 mt-10">
  <a
    href="https://github.com/Ninjacodes-rgb"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:scale-125 transition duration-300 text-gray-300 hover:text-sun-gold hover:drop-shadow-[0_0_10px_rgba(242,169,0,0.8)]"
  >
    <Github size={32} />
  </a>

  <a
    href="https://www.linkedin.com/in/subham-das-254454371/"
    target="_blank"
    rel="noopener noreferrer"
    className="hover:scale-125 transition duration-300 text-gray-300 hover:text-krypton-blue-light hover:drop-shadow-[0_0_10px_rgba(0,45,114,0.8)]"
  >
    <Linkedin size={32} />
  </a>

  <a
    href="mailto:subhamd3005@gmail.com"
    className="hover:scale-125 transition duration-300 text-gray-300 hover:text-cape-red hover:drop-shadow-[0_0_10px_rgba(200,16,46,0.8)]"
  >
    <Mail size={32} />
  </a>
</div>
{/* Scroll Indicator */}
<div className="absolute bottom-10 flex flex-col items-center">
  
  <span className="text-gray-400 text-sm mb-2 tracking-widest font-bold">
    SCROLL
  </span>

  <Motion.div
    animate={{ y: [0, 10, 0] }}
    transition={{ duration: 1.5, repeat: Infinity }}
    className="w-6 h-10 border-2 border-steel-bright rounded-full flex justify-center shadow-[0_0_10px_rgba(141,160,182,0.3)]"
  >
    <div className="w-1.5 h-3 bg-cape-red rounded-full mt-2"></div>
  </Motion.div>

</div>
    </section>
  );
}