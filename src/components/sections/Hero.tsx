"use client";

import { motion } from "framer-motion";
import { CalendarHeart } from "lucide-react";
import Image from "next/image";
import { useModal } from "@/components/providers/ModalProvider";

export default function Hero() {
  const { openModal } = useModal();
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
      >
        <Image
          src="/images/hero_clinic_interior_1781200942499.png"
          alt="Interior de Patitas Grooming Spa"
          fill
          className="object-cover object-center brightness-[0.65]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 text-center px-4 max-w-4xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 drop-shadow-lg tracking-tight">
            Patitas <span className="text-accent">Grooming Spa</span>
          </h1>
          <h2 className="text-2xl md:text-4xl font-bold text-gray-100 mb-6 drop-shadow-md">
            Mascotas Felices, Humanos Felices.
          </h2>
        </motion.div>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto drop-shadow-md font-medium"
        >
          Experiencia premium de grooming y spa. Cuidamos a tu mejor amigo con los mejores productos y todo nuestro amor.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.8, type: "spring", bounce: 0.5 }}
        >
          <button onClick={() => openModal("booking")} className="bg-primary hover:bg-primary-hover text-white text-xl px-10 py-5 rounded-full font-bold transition-all flex items-center gap-3 mx-auto group active:scale-95">
            <CalendarHeart className="group-hover:rotate-12 transition-transform" size={28} />
            Agendar Cita Ahora
          </button>
        </motion.div>
      </div>
    </section>
  );
}
