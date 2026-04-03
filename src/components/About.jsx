import { motion as Motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

export default function About() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24">

      <div className="max-w-4xl text-center">

        <Motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-8 liquid-text"
        >
          Summary
        </Motion.h2>

        <Motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="glass-panel p-8 rounded-2xl text-gray-200 text-lg leading-relaxed shadow-xl"
        >
          <Typewriter
            words={[
              "I am a student at Narula Institute of Technology dedicated to mastering the art of software development. I bridge the gap between complex backend logic and seamless frontend experiences. I am equally comfortable building in JavaScript (MERN/MEAN) as I am writing high-performance code in Java, C++, or Python. Proficient in architecting databases using MySQL and MongoDB. I am driven by curiosity and a commitment to continuous learning in the ever-evolving tech landscape. Reach out if you'd like to collaborate!"
            ]}
            cursor
            cursorStyle="|"
            typeSpeed={25}
            deleteSpeed={0}
            delaySpeed={1000}
          />
        </Motion.div>

      </div>

      {/* Scroll Indicator */}
      <Motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 2 }}
        viewport={{ once: true }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-gray-400 text-sm mb-2 tracking-widest">
          SCROLL
        </span>

        <Motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-steel-bright rounded-full flex justify-center shadow-[0_0_10px_rgba(141,160,182,0.3)]"
        >
          <div className="w-1.5 h-3 bg-krypton-blue rounded-full mt-2"></div>
        </Motion.div>
      </Motion.div>

    </section>
  );
}