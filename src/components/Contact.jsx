import { Phone, Mail } from "lucide-react";

export default function Contact() {
  return (
    <section className="py-20 px-10 md:px-32 text-center bg-gray-900">
      <h2 className="text-4xl font-bold mb-6">Contact Me</h2>
      <div className="flex justify-center gap-8">
        <div className="flex items-center gap-2">
          <Phone size={18} /> +91-9007861051
        </div>
        <div className="flex items-center gap-2">
          <Mail size={18} /> subhamd3005@gmail.com
        </div>
      </div>
    </section>
  );
}
