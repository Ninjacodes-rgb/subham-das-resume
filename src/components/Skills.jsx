import { motion as Motion } from "framer-motion";

export default function Skills() {
  const skills = [
    "C", "C++", "Java",
    "React", "Node.js", "MERN",
    "JavaScript", "Tailwind CSS",
    "Python", "AI/ML",
    "MySQL", "MongoDB"
  ];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24">

      {/* Title */}
      <Motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl font-bold mb-12 liquid-text"
      >
        Skills
      </Motion.h2>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl">
        {skills.map((skill, index) => (
          <Motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="glass-panel glass-panel-hover rounded-xl px-8 py-6 text-center"
          >
            <p className="text-lg font-semibold text-metallic">{skill}</p>
          </Motion.div>
        ))}
      </div>

      {/* Scroll Indicator */}
      <Motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 1 }}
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
          <div className="w-1.5 h-3 bg-sun-gold rounded-full mt-2"></div>
        </Motion.div>
      </Motion.div>

    </section>
  );
}