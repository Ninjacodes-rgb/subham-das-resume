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
        className="text-4xl font-bold mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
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
            className="bg-white/5 backdrop-blur-lg border border-cyan-400/20 rounded-xl px-8 py-6 text-center 
                       hover:scale-110 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.4)]
                       transition duration-300"
          >
            <p className="text-lg text-white">{skill}</p>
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
          className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center"
        >
          <div className="w-1.5 h-3 bg-cyan-400 rounded-full mt-2"></div>
        </Motion.div>
      </Motion.div>

    </section>
  );
}