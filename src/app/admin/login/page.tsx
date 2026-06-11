"use client";

import { useState } from "react";
import { loginAction } from "@/app/actions/auth";
import { Scissors, Lock, Loader2 } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    setLoading(true);
    setError(null);
    const result = await loginAction(formData);
    if (result?.error) {
      setError(result.error);
      setLoading(false);
    }
    // Si es exitoso, la redirección es automática desde el servidor (Next.js)
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50/50 p-4">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden"
      >
        <div className="bg-primary p-8 text-white text-center">
          <div className="bg-white/20 p-4 rounded-full w-max mx-auto mb-4">
            <Lock size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-1">Acceso Administrativo</h2>
          <p className="text-white/80 text-sm">Ingresa la contraseña maestra para continuar</p>
        </div>

        <div className="p-8">
          <form action={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Contraseña Maestra</label>
              <input 
                name="password"
                type="password"
                required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all text-foreground"
                placeholder="••••••••"
              />
              {error && (
                <motion.p 
                  initial={{ opacity: 0, x: -10 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  className="text-red-500 text-sm font-bold mt-2"
                >
                  {error}
                </motion.p>
              )}
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-foreground hover:bg-primary text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-70"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : "Iniciar Sesión Segura"}
            </button>
          </form>
        </div>

        <div className="bg-gray-50 p-4 text-center border-t border-gray-100">
          <div className="flex items-center justify-center gap-2 text-gray-400">
            <Scissors size={16} /> <span className="text-sm font-bold">Patitas Grooming Spa</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
