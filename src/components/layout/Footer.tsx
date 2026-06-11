"use client";

import { MapPin, Phone } from "lucide-react";
import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#1A1A24] text-white pt-16 pb-8 px-6 md:px-12 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Patitas Grooming Spa Logo" className="w-10 h-10 object-contain bg-white rounded-xl" />
            <h3 className="text-2xl font-bold text-primary">Patitas Grooming Spa</h3>
          </div>
          <p className="text-gray-400">Mascotas Felices, Humanos Felices. El mejor cuidado estético para tu mejor amigo.</p>
          <div className="flex gap-4 pt-4">
            <a href="https://www.instagram.com/patitasgroomingspa/" target="_blank" rel="noreferrer" className="bg-white/10 p-3 rounded-full hover:bg-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="bg-white/10 p-3 rounded-full hover:bg-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-xl font-bold">Contacto</h4>
          <div className="flex items-start gap-3 text-gray-400">
            <MapPin className="text-primary shrink-0 mt-1" size={20} />
            <p>Ventura Mall, Av. Oswaldo Guayasamín 1/2, Quito 170903, 170902 Quito</p>
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <Phone className="text-primary shrink-0" size={20} />
            <p>+593 96 737 9425</p>
          </div>
          <div className="pt-4 text-gray-400">
            <p className="font-bold text-white mb-2">Horarios:</p>
            <p>Lunes - Sábado: 09:00 - 18:00</p>
            <p>Domingo: Cerrado</p>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl overflow-hidden shadow-xl border border-white/10 h-64">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.165035318156!2d-78.43349196016787!3d-0.21102667572794892!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d5913f2842a3ff%3A0x85fe63e2da651bf9!2sPatitas%20Grooming%20Spa!5e0!3m2!1ses!2sec!4v1781200183745!5m2!1ses!2sec" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Patitas Grooming Spa. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}
