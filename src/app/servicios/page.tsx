"use client";

import { CheckCircle2, CalendarPlus, Info } from "lucide-react";
import Image from "next/image";
import { useModal } from "@/components/providers/ModalProvider";

const allDetailedServices = [
  {
    id: "bano-temperado",
    title: "Baño Temperado",
    desc: "Limpieza profunda y relajante con agua a temperatura controlada para evitar el estrés térmico.",
    benefits: "Mejora la circulación, relaja la musculatura y elimina la suciedad profunda sin dañar la barrera lipídica natural.",
    image: "/images/dog_grooming_1781200953687.png"
  },
  {
    id: "secado",
    title: "Secado Profesional",
    desc: "Secado minucioso con sopladoras de baja contaminación acústica y temperatura regulable.",
    benefits: "Evita la proliferación de hongos por humedad retenida y reduce la ansiedad por ruido.",
    image: "/images/hero_clinic_interior_1781200942499.png"
  },
  {
    id: "cepillado",
    title: "Cepillado y Deslanado",
    desc: "Técnica de cepillado que elimina el pelo muerto retenido en el manto.",
    benefits: "Previene la formación de nudos severos y permite que la piel respire correctamente.",
    image: "/images/team_member_1781200973872.png"
  },
  {
    id: "corte-raza",
    title: "Corte de Raza Especializado",
    desc: "Corte estructurado según el estándar internacional de la raza, usando tijeras y máquina.",
    benefits: "Mantiene la identidad visual de la raza y facilita el mantenimiento en casa.",
    image: "/images/dog_grooming_1781200953687.png"
  },
  {
    id: "unas",
    title: "Corte y Limado de Uñas",
    desc: "Corte seguro de uñas y limado posterior para suavizar los bordes.",
    benefits: "Evita malformaciones al caminar, uñas encarnadas y rasguños accidentales en casa.",
    image: "/images/hero_clinic_interior_1781200942499.png"
  },
  {
    id: "orejas",
    title: "Limpieza de Orejas",
    desc: "Remoción suave de cera, suciedad y exceso de pelo en el canal auditivo con lociones especializadas.",
    benefits: "Previene otitis y malos olores, manteniendo el oído libre de infecciones.",
    image: "/images/team_member_1781200973872.png"
  },
  {
    id: "glandulas",
    title: "Vaciado de Glándulas",
    desc: "Vaciado manual y seguro de las glándulas anales por parte de nuestros groomers certificados.",
    benefits: "Alivia molestias, evita infecciones severas y elimina olores corporales intensos.",
    image: "/images/dog_grooming_1781200953687.png"
  },
  {
    id: "accesorio",
    title: "Accesorio de Temporada",
    desc: "Colocación de lazos, pañuelos o moños estéticos de alta calidad.",
    benefits: "Otorga un toque coqueto y distintivo que resalta la belleza de tu mascota tras su día de spa.",
    image: "/images/hero_clinic_interior_1781200942499.png"
  },
  {
    id: "perfume",
    title: "Perfume de Niño y Niña",
    desc: "Aplicación de fragancias hipoalergénicas exclusivas para mascotas, sin alcohol.",
    benefits: "Deja un aroma duradero y agradable sin irritar el olfato ultrasensible de perros y gatos.",
    image: "/images/team_member_1781200973872.png"
  },
  {
    id: "bano-ozono",
    title: "Baño Terapéutico de Ozono",
    desc: "Tratamiento con agua ozonizada que purifica la piel a nivel celular.",
    benefits: "Combate bacterias, alivia dermatitis, acelera la cicatrización y desodoriza profundamente.",
    image: "/images/dog_grooming_1781200953687.png"
  },
  {
    id: "antipulgas",
    title: "Baño Antipulgas y Garrapatas",
    desc: "Uso de champús medicados y técnicas de remoción para eliminar ectoparásitos.",
    benefits: "Erradica infestaciones activas, brindando alivio inmediato al picor y protegiendo el hogar.",
    image: "/images/hero_clinic_interior_1781200942499.png"
  }
];

export default function ServiciosPage() {
  const { openModal } = useModal();

  return (
    <div className="bg-background min-h-screen pt-12 pb-24 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-extrabold text-foreground mb-6">Nuestro Catálogo <span className="text-primary">Profesional</span></h1>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto">Conoce a detalle cada uno de los tratamientos y mimos que ofrecemos para asegurar la salud estética de tu mascota.</p>
        </header>

        <div className="space-y-16">
          {allDetailedServices.map((service, idx) => (
            <div key={service.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col md:flex-row hover:shadow-2xl transition-shadow group">
              <div className="relative h-64 md:h-auto md:w-2/5 w-full">
                <Image src={service.image} alt={service.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-8 md:w-3/5 flex flex-col justify-center">
                <h3 className="text-3xl font-bold text-foreground mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">{service.desc}</p>
                
                <div className="bg-primary/5 rounded-2xl p-5 mb-8 border border-primary/10">
                  <h4 className="font-bold text-primary flex items-center gap-2 mb-2">
                    <CheckCircle2 size={18} /> Beneficios Clave
                  </h4>
                  <p className="text-sm text-gray-700">{service.benefits}</p>
                </div>

                <button onClick={() => openModal("booking")} className="w-full sm:w-auto bg-primary hover:bg-primary-hover text-white font-bold py-4 px-8 rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors active:scale-95">
                  <CalendarPlus size={20} />
                  Agendar este servicio
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
