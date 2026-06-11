"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Droplet, Wind, Scissors, Beaker, ShieldCheck } from "lucide-react";

// Lista exhaustiva de servicios para previsualización
const allServices = [
  { id: 1, title: "Baño Temperado", icon: <Droplet size={24} /> },
  { id: 2, title: "Secado", icon: <Wind size={24} /> },
  { id: 3, title: "Cepillado", icon: <Scissors size={24} /> },
  { id: 4, title: "Corte de Raza", icon: <Scissors size={24} /> },
  { id: 5, title: "Uñas", icon: <Sparkles size={24} /> },
  { id: 6, title: "Orejas", icon: <ShieldCheck size={24} /> },
  { id: 7, title: "Glándulas", icon: <Beaker size={24} /> },
  { id: 8, title: "Accesorio", icon: <Sparkles size={24} /> },
  { id: 9, title: "Perfume", icon: <Droplet size={24} /> },
  { id: 10, title: "Baño de Ozono", icon: <Wind size={24} /> },
  { id: 11, title: "Baño Antipulgas", icon: <ShieldCheck size={24} /> },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { type: "spring" } }
};

export default function ServicesFlash() {
  return (
    <section className="py-24 px-6 md:px-12 bg-surface relative">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-extrabold text-foreground mb-4"
        >
          Nuestros <span className="text-primary">Servicios</span>
        </motion.h2>
        <p className="text-gray-500 text-lg mb-16 max-w-2xl mx-auto">
          Todo lo que tu mascota necesita, desde lo esencial hasta tratamientos terapéuticos de spa.
        </p>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
        >
          {allServices.map((service) => (
            <motion.div 
              key={service.id}
              variants={itemVariants}
              whileHover={{ y: -5, scale: 1.05 }}
              className="bg-white rounded-2xl p-4 shadow-md border border-gray-100 flex flex-col items-center text-center justify-center gap-3 aspect-square group cursor-default"
            >
              <div className="bg-primary/10 text-primary p-3 rounded-full group-hover:bg-primary group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="font-bold text-sm text-foreground">{service.title}</h3>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center">
          <Link href="/servicios" className="inline-block bg-primary hover:bg-primary-hover text-white px-10 py-5 rounded-full font-bold text-lg shadow-xl shadow-primary/30 transition-all active:scale-95">
            Ver Catálogo de Servicios Completos
          </Link>
        </div>
      </div>
    </section>
  );
}
