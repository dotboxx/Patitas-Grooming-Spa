"use client";

import { motion } from "framer-motion";
import { Star, MessageCircle, Camera } from "lucide-react";
import { useModal } from "@/components/providers/ModalProvider";

const reviews = [
  { id: 1, name: "Max", owner: "Laura G.", rating: 5, text: "Excelente servicio! Max quedó oliendo delicioso y súper suave." },
  { id: 2, name: "Luna", owner: "Carlos M.", rating: 5, text: "El personal es muy amable. Primera vez que Luna no se estresa en el baño." },
  { id: 3, name: "Rocky", owner: "Ana P.", rating: 4, text: "Muy profesionales con el corte de raza. Volveremos seguro." },
];

export default function Reviews() {
  const { openModal } = useModal();

  return (
    <section className="py-24 px-6 md:px-12 bg-primary/10 relative">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-foreground mb-12">
          Experiencias Felices
        </h2>
        
        {/* Simple Flex Carousel alternative for MVP */}
        <div className="flex flex-wrap justify-center gap-8 mb-16">
          {reviews.map((review, i) => (
            <motion.div 
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white rounded-3xl p-8 shadow-lg max-w-sm w-full text-left relative"
            >
              <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-accent text-foreground font-bold rounded-full w-12 h-12 flex items-center justify-center shadow-md">
                {review.rating}.0
              </div>
              <div className="flex text-accent mb-4">
                {[...Array(review.rating)].map((_, idx) => <Star key={idx} fill="currentColor" size={20} />)}
              </div>
              <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
              <div>
                <p className="font-bold text-foreground">{review.name}</p>
                <p className="text-sm text-gray-500">de {review.owner}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <button onClick={() => openModal("gallery")} className="flex items-center gap-2 bg-white text-primary border-2 border-primary hover:bg-primary hover:text-white px-8 py-4 rounded-full font-bold transition-colors shadow-md w-full sm:w-auto justify-center">
            <Camera size={20} />
            Ver Galería de Pacientes
          </button>
          <button onClick={() => openModal("review")} className="flex items-center gap-2 bg-foreground text-white hover:bg-primary px-8 py-4 rounded-full font-bold transition-colors shadow-md w-full sm:w-auto justify-center">
            <MessageCircle size={20} />
            Dejar una Reseña
          </button>
        </div>
      </div>
    </section>
  );
}
