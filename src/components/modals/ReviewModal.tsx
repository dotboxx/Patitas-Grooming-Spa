"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Star, CheckCircle2, Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { createReview } from "@/app/actions/reviews";

export default function ReviewModal({ onClose }: { onClose: () => void }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (rating === 0) {
      setErrorMsg("Por favor, selecciona una calificación en estrellas.");
      return;
    }

    const formData = new FormData(e.currentTarget);
    formData.append("rating", rating.toString());

    startTransition(async () => {
      setErrorMsg(null);
      const res = await createReview(formData);
      if (res?.error) {
        setErrorMsg(res.error);
      } else {
        setSuccess(true);
      }
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        className="absolute inset-0 bg-black/40 backdrop-blur-md"
        onClick={onClose}
      />
      
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col"
      >
        <div className="bg-foreground p-6 text-white text-center relative">
          <button onClick={onClose} className="absolute top-4 right-4 bg-white/20 p-2 rounded-full hover:bg-white/40 transition-colors">
            <X size={20} />
          </button>
          <h2 className="text-2xl font-bold">Cuéntanos tu experiencia</h2>
          <p className="text-white/80 text-sm mt-2">Tu opinión nos ayuda a mejorar cada día.</p>
        </div>

        <div className="p-8">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-8"
              >
                <div className="text-green-500 mb-4">
                  <CheckCircle2 size={80} />
                </div>
                <h3 className="text-3xl font-extrabold text-foreground mb-2">¡Gracias por tu reseña!</h3>
                <p className="text-gray-500 mb-8">
                  Tu opinión ha sido enviada con éxito. La revisaremos y pronto aparecerá en nuestra página principal.
                </p>
                <button 
                  onClick={onClose}
                  className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors"
                >
                  Cerrar
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={handleSubmit} className="space-y-6">
                {errorMsg && (
                  <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-bold border border-red-200 text-center">
                    {errorMsg}
                  </div>
                )}
                <div className="flex justify-center gap-2 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      onClick={() => setRating(star)}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star 
                        size={40} 
                        fill={(hoverRating || rating) >= star ? "#2563EB" : "transparent"}
                        className={`${(hoverRating || rating) >= star ? "text-primary drop-shadow-[0_0_10px_rgba(37,99,235,0.8)]" : "text-gray-300"} transition-colors`}
                      />
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Tu Nombre</label>
                  <input name="owner_name" required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Ej. Ana Pérez" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Nombre de tu Mascota</label>
                  <input name="pet_name" required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Ej. Luna" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Tu Experiencia</label>
                  <textarea name="comment" required rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-none" placeholder="¿Qué fue lo que más te gustó?"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isPending}
                  className="w-full bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isPending ? <Loader2 className="animate-spin" size={20} /> : null}
                  {isPending ? "Enviando..." : "Enviar Reseña"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
