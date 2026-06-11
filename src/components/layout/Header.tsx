"use client";

import Link from "next/link";
import { Scissors, Menu, X } from "lucide-react";
import { useModal } from "@/components/providers/ModalProvider";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function Header() {
  const { openModal } = useModal();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="fixed top-0 w-full z-50 glass transition-all duration-300 py-4 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-2 group z-50">
          <div className="bg-primary text-white p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <Scissors size={24} />
          </div>
          <span className="font-bold text-xl text-foreground tracking-tight">
            Patitas <span className="text-primary">Spa</span>
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-medium">
          <Link href="/sobre-nosotros" className="hover:text-primary transition-colors">Nosotros</Link>
          <Link href="/servicios" className="hover:text-primary transition-colors">Servicios</Link>
          <button onClick={() => openModal("booking")} className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-full font-bold shadow-lg transition-all active:scale-95">
            Agendar Cita
          </button>
        </nav>

        {/* Mobile Toggle Button */}
        <button 
          className="md:hidden z-50 p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: "spring", damping: 25 }}
            className="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-2xl md:hidden flex flex-col p-6 gap-6 text-center z-40"
          >
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/sobre-nosotros" className="text-lg font-bold text-foreground hover:text-primary py-2 border-b border-gray-50">
              Nosotros
            </Link>
            <Link onClick={() => setIsMobileMenuOpen(false)} href="/servicios" className="text-lg font-bold text-foreground hover:text-primary py-2 border-b border-gray-50">
              Servicios
            </Link>
            <button 
              onClick={() => { setIsMobileMenuOpen(false); openModal("booking"); }} 
              className="bg-primary hover:bg-primary-hover text-white px-6 py-4 rounded-full font-bold shadow-lg active:scale-95 w-full transition-all mt-2"
            >
              Agendar Cita
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
