"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";

export default function Essence() {
  return (
    <section className="py-24 px-6 md:px-12 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          className="relative h-[500px] w-full rounded-3xl overflow-hidden shadow-2xl"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <Image 
            src="/images/team_member_1781200973872.png" 
            alt="Nuestro Equipo" 
            fill 
            className="object-cover"
          />
          <div className="absolute bottom-6 left-6 glass px-6 py-4 rounded-2xl flex items-center gap-4">
            <div className="bg-primary p-3 rounded-full text-white">
              <Heart size={24} />
            </div>
            <div>
              <p className="font-bold text-foreground">100% Pet Friendly</p>
              <p className="text-sm text-gray-600">Trato libre de estrés</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-6">
            Nuestra Esencia
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            En <span className="text-primary font-bold">Patitas Grooming Spa</span>, creemos que cada mascota merece ser tratada como realeza. Nuestro equipo de profesionales apasionados se dedica a brindar una experiencia de spa relajante, segura y llena de mimos para tu peludo.
          </p>
          <ul className="space-y-4 mb-10 text-gray-700 font-medium">
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-secondary" /> Uso de productos premium e hipoalergénicos.</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-secondary" /> Instalaciones higienizadas y seguras.</li>
            <li className="flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-secondary" /> Personal altamente capacitado y amante de los animales.</li>
          </ul>
          
          <Link href="/sobre-nosotros" className="inline-flex items-center gap-2 bg-foreground text-white px-8 py-4 rounded-full font-bold hover:bg-primary transition-colors group">
            Conoce Nuestra Historia
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
