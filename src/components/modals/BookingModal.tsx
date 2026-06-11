"use client";

import { motion } from "framer-motion";
import { X, Calendar as CalendarIcon, Clock } from "lucide-react";
import { useState } from "react";
import { format, isSameDay } from "date-fns";
import { es } from "date-fns/locale";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

// Mock Supabase Data
const mockBookedSlots = ["10:00", "11:30", "14:00", "16:30"];
const CLOSING_TIME = "18:00";
const MAX_SELECTABLE_TIME = "17:30";

const generateTimeSlots = () => {
  const slots = [];
  for (let h = 9; h <= 17; h++) {
    slots.push(`${h.toString().padStart(2, "0")}:00`);
    if (h < 17 || (h === 17 && "17:30" <= MAX_SELECTABLE_TIME)) {
      slots.push(`${h.toString().padStart(2, "0")}:30`);
    }
  }
  return slots;
};

export default function BookingModal({ onClose }: { onClose: () => void }) {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  const timeSlots = generateTimeSlots();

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
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="bg-primary p-6 text-white text-center relative">
          <button onClick={onClose} className="absolute top-4 right-4 bg-white/20 p-2 rounded-full hover:bg-white/40 transition-colors">
            <X size={20} />
          </button>
          <CalendarIcon size={40} className="mx-auto mb-4 opacity-90" />
          <h2 className="text-2xl font-bold">Agendamiento Inteligente</h2>
          <p className="text-white/80 text-sm">Reserva tu bloque de 30 minutos</p>
        </div>

        <div className="p-6 overflow-y-auto flex-1 hide-scrollbar">
          {step === 1 ? (
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-1">
                <h3 className="font-bold text-foreground mb-3 border-b pb-2">1. Selecciona el Día</h3>
                <div className="flex justify-center bg-surface p-4 rounded-2xl border border-gray-100">
                  <DayPicker
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    locale={es}
                    disabled={{ before: new Date() }}
                    modifiersClassNames={{
                      selected: "bg-primary text-white hover:bg-primary-hover font-bold",
                      today: "font-bold text-primary",
                    }}
                    styles={{
                      caption: { color: "var(--color-foreground)", fontWeight: "bold" },
                      head_cell: { color: "var(--color-muted)", fontWeight: "bold" },
                    }}
                  />
                </div>
              </div>

              <div className="flex-1">
                <h3 className="font-bold text-foreground mb-3 border-b pb-2 flex items-center gap-2"><Clock size={16}/> 2. Selecciona la Hora</h3>
                {selectedDate ? (
                  <div className="grid grid-cols-3 gap-3">
                    {timeSlots.map(slot => {
                      const isBooked = mockBookedSlots.includes(slot);
                      const isSelected = selectedTime === slot;
                      return (
                        <button 
                          key={slot}
                          disabled={isBooked}
                          onClick={() => setSelectedTime(slot)}
                          className={`py-2 rounded-xl text-sm font-bold transition-all border-2
                            ${isBooked ? 'bg-gray-100 text-gray-400 border-gray-100 cursor-not-allowed opacity-50' : 
                              isSelected ? 'bg-primary border-primary text-white shadow-md shadow-primary/30' : 
                              'border-gray-200 text-foreground hover:border-primary'}
                          `}
                        >
                          {slot}
                        </button>
                      )
                    })}
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-gray-400 text-center p-6 border-2 border-dashed border-gray-200 rounded-2xl">
                    Selecciona un día en el calendario para ver los horarios disponibles.
                  </div>
                )}
              </div>
            </div>
          ) : (
            <form className="space-y-4 max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); alert("¡Reserva confirmada! (Mock)"); onClose(); }}>
              <div className="bg-primary/5 p-4 rounded-xl border border-primary/20 mb-6 text-center">
                <p className="text-primary font-bold">Resumen de la cita:</p>
                <p className="text-foreground">{selectedDate ? format(selectedDate, "PPP", { locale: es }) : ""} a las {selectedTime}</p>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Nombre del Dueño</label>
                <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Ej. Juan Pérez" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Nombre de la Mascota</label>
                <input required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" placeholder="Ej. Firulais" />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">Motivo de Consulta</label>
                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
                  <option>Baño y Peluquería</option>
                  <option>Baño de Ozono</option>
                  <option>Corte de Uñas</option>
                </select>
              </div>
            </form>
          )}
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
          {step === 2 && (
            <button onClick={() => setStep(1)} className="text-gray-500 font-bold hover:text-foreground">Volver</button>
          )}
          <button 
            disabled={!selectedTime || !selectedDate || (step === 1 && !selectedTime)}
            onClick={() => step === 1 ? setStep(2) : document.querySelector('form')?.requestSubmit()}
            className="ml-auto bg-foreground hover:bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 1 ? "Continuar" : "Confirmar Reserva"}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
