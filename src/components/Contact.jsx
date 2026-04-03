import { Phone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-20 px-10 md:px-32 text-center bg-black/30 backdrop-blur-md border-t border-steel-bright border-opacity-20 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      <div className="max-w-2xl mx-auto glass-panel p-10 rounded-2xl">
        <h2 className="text-4xl font-bold mb-8 liquid-text">Contact Me</h2>
        <div className="flex flex-col md:flex-row justify-center gap-8 text-lg font-medium">
          <div className="flex items-center justify-center gap-3 hover:text-sun-gold transition-colors duration-300">
            <Phone size={24} className="text-cape-red" /> +91-9007861051
          </div>
          <div className="flex items-center justify-center gap-3 hover:text-krypton-blue-light transition-colors duration-300">
            <Mail size={24} className="text-sun-gold" /> subhamd3005@gmail.com
          </div>
        </div>
      </div>
    </section>
  );
}
