export default function Projects() {
  const projects = [
    {
      title: "Chat app",
      description: "MERN+ Chat app",
      url: "https://github.com/Ninjacodes-rgb/Real-Time-Chat-App" // replace with actual link
    },
    {
      title: "Weather App",
      description: "A Simple Weather App using Javascript.",
      url: "https://github.com/Ninjacodes-rgb/weather-app"
    },
    {
      title: "AI Research Intelligence Engine",
      description: "AI-Reasearch Intelligence Engine",
      url: "https://github.com/Ninjacodes-rgb/AI-Research-Intelligence-Engine"
    }
  ];

  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-24 space-y-8">
      <h2 className="text-4xl font-bold mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        Projects
      </h2>

      {projects.map((proj, idx) => (
        <a
          key={idx}
          href={proj.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block"
        >
          <div className="bg-white/5 backdrop-blur-lg p-8 rounded-xl border border-cyan-400/20 max-w-2xl text-center hover:scale-110 transition duration-300">
            <h3 className="text-2xl font-semibold mb-4">{proj.title}</h3>
            <p className="text-gray-300">{proj.description}</p>
          </div>
        </a>
      ))}
    </section>
  );
}