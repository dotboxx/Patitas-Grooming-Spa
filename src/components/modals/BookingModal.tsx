"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Calendar as CalendarIcon, Clock, Phone, Loader2, CheckCircle2 } from "lucide-react";
import { useState, useTransition, useEffect } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { createAppointment, getBookedSlots } from "@/app/actions/appointments";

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
  const [petSize, setPetSize] = useState<"Pequeño" | "Mediano" | "Grande">("Pequeño");
  const [step, setStep] = useState(1);
  const [isPending, startTransition] = useTransition();
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);

  const timeSlots = generateTimeSlots();

  useEffect(() => {
    if (!selectedDate) return;
    const fetchSlots = async () => {
      setIsLoadingSlots(true);
      setSelectedTime(null); // Resetear tiempo al cambiar de día
      try {
        const slots = await getBookedSlots(format(selectedDate, "yyyy-MM-dd"));
        setBookedSlots(slots);
      } catch (e) {
        console.error("Error fetching slots", e);
      } finally {
        setIsLoadingSlots(false);
      }
    };
    fetchSlots();
  }, [selectedDate]);

  const handleBookingSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedDate || !selectedTime) return;

    const formData = new FormData(e.currentTarget);
    formData.append("appointment_date", format(selectedDate, "yyyy-MM-dd"));
    formData.append("appointment_time", selectedTime);
    formData.append("pet_size", petSize); // Añadido para el backend

    startTransition(async () => {
      setErrorMsg(null);
      const res = await createAppointment(formData);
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
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative bg-white rounded-3xl shadow-2xl w-full max-w-4xl overflow-hidden flex flex-col max-h-[90vh]"
      >
        <div className="bg-primary p-6 text-white text-center relative">
          <button onClick={onClose} className="absolute top-4 right-4 bg-white/20 p-2 rounded-full hover:bg-white/40 transition-colors">
            <X size={20} />
          </button>
          <CalendarIcon size={40} className="mx-auto mb-4 opacity-90" />
          <h2 className="text-2xl font-bold">Agendamiento Inteligente</h2>
          <p className="text-white/80 text-sm">Validación en tiempo real para tu mascota</p>
        </div>

        <div className="p-6 overflow-y-auto flex-1 hide-scrollbar relative">
          <AnimatePresence mode="wait">
            {success ? (
              <motion.div 
                key="success"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center p-10 h-full"
              >
                <div className="text-green-500 mb-4">
                  <CheckCircle2 size={80} />
                </div>
                <h3 className="text-3xl font-extrabold text-foreground mb-2">¡Reserva Exitosa!</h3>
                <p className="text-gray-500 mb-8">
                  Te hemos agendado para el <span className="font-bold text-primary">{selectedDate && format(selectedDate, "PPP", { locale: es })} a las {selectedTime}</span>. Nos pondremos en contacto contigo pronto.
                </p>
                <button 
                  onClick={onClose}
                  className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors"
                >
                  Cerrar
                </button>
              </motion.div>
            ) : step === 1 ? (
              <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 md:border-r md:border-gray-100 md:pr-8">
                  <h3 className="font-bold text-foreground mb-3 border-b pb-2">1. Selecciona el Día</h3>
                  <div className="flex justify-center bg-surface p-4 rounded-2xl border border-gray-100">
                    <DayPicker
                      mode="single"
                      selected={selectedDate}
                      onSelect={(date) => {
                        if (date) setSelectedDate(date);
                      }}
                      locale={es}
                      disabled={{ before: new Date() }}
                      modifiersClassNames={{
                        selected: "bg-primary text-white hover:bg-primary-hover font-bold",
                        today: "font-bold text-primary",
                      }}
                    />
                  </div>
                </div>

                <div className="flex-1">
                  <h3 className="font-bold text-foreground mb-3 border-b pb-2">2. Tamaño de Mascota</h3>
                  <div className="flex gap-2 mb-6">
                    {(["Pequeño", "Mediano", "Grande"] as const).map(size => (
                      <button 
                        key={size} 
                        type="button"
                        onClick={() => {
                          setPetSize(size);
                          setSelectedTime(null); // Resetear hora porque cambia la duración
                        }}
                        className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border-2
                          ${petSize === size ? 'bg-primary border-primary text-white shadow-md shadow-primary/30' : 'bg-gray-50 border-gray-200 text-gray-500 hover:border-primary'}`}
                      >
                        {size}<br/>
                        <span className="text-[10px] font-normal opacity-80">{size === "Grande" ? "60 min" : "30 min"}</span>
                      </button>
                    ))}
                  </div>

                  <h3 className="font-bold text-foreground mb-3 border-b pb-2 flex items-center gap-2"><Clock size={16}/> 3. Selecciona la Hora</h3>
                  {isLoadingSlots ? (
                    <div className="h-48 flex flex-col items-center justify-center text-gray-400">
                      <Loader2 className="animate-spin mb-3 text-primary" size={32} />
                      <p className="font-medium text-sm">Verificando disponibilidad...</p>
                    </div>
                  ) : selectedDate ? (
                    <div className="grid grid-cols-3 gap-3">
                      {timeSlots.map((slot, index) => {
                        const isDirectlyBooked = bookedSlots.includes(slot);
                        let isBooked = isDirectlyBooked;
                        
                        // Si es grande, verificar el siguiente bloque también
                        if (!isBooked && petSize === "Grande") {
                          const nextSlot = timeSlots[index + 1];
                          // Si no hay siguiente slot (17:30) o el siguiente está ocupado, no podemos agendar 60 min.
                          if (!nextSlot || bookedSlots.includes(nextSlot)) {
                            isBooked = true;
                          }
                        }

                        const isSelected = selectedTime === slot;
                        return (
                          <button 
                            key={slot}
                            type="button"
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
                      Selecciona un día en el calendario.
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.form key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-4 max-w-md mx-auto" id="booking-form" onSubmit={handleBookingSubmit}>
                <div className="bg-primary/5 p-4 rounded-xl border border-primary/20 mb-6 text-center">
                  <p className="text-primary font-bold">Resumen de la cita:</p>
                  <p className="text-foreground font-medium">{selectedDate ? format(selectedDate, "PPP", { locale: es }) : ""} a las <span className="font-extrabold">{selectedTime}</span></p>
                  <div className="inline-block bg-primary text-white text-xs font-bold px-3 py-1 rounded-full mt-2">
                    {petSize} ({petSize === "Grande" ? "60 mins" : "30 mins"})
                  </div>
                </div>
                
                {errorMsg && (
                  <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm font-bold border border-red-200 mb-4 text-center">
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Nombre del Dueño</label>
                  <input name="client_name" required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground" placeholder="Ej. Juan Pérez" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">WhatsApp de Contacto</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-3 text-gray-400" size={20} />
                    <input 
                      name="phone" 
                      required 
                      type="tel" 
                      pattern="^09\d{8}$"
                      maxLength={10}
                      title="Debe empezar con 09 y tener 10 números en total (Ej. 0991234567)"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground" 
                      placeholder="Ej. 0991234567" 
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1 ml-1">Debe tener 10 dígitos y empezar con 09.</p>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Nombre de la Mascota</label>
                  <input name="pet_name" required type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground" placeholder="Ej. Firulais" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1">Motivo de Consulta</label>
                  <select name="service" required className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-foreground">
                    <option value="" disabled selected>Selecciona un servicio</option>
                    <option value="Spa Completo (Paquete Recomendado)">Spa Completo (Paquete Recomendado)</option>
                    <option value="Baño Temperado">Baño Temperado</option>
                    <option value="Secado Profesional">Secado Profesional</option>
                    <option value="Cepillado y Deslanado">Cepillado y Deslanado</option>
                    <option value="Corte de Raza Especializado">Corte de Raza Especializado</option>
                    <option value="Corte y Limado de Uñas">Corte y Limado de Uñas</option>
                    <option value="Limpieza de Orejas">Limpieza de Orejas</option>
                    <option value="Vaciado de Glándulas">Vaciado de Glándulas</option>
                    <option value="Baño Terapéutico de Ozono">Baño Terapéutico de Ozono</option>
                    <option value="Baño Antipulgas y Garrapatas">Baño Antipulgas y Garrapatas</option>
                    <option value="Perfume de Niño y Niña">Perfume de Niño y Niña</option>
                    <option value="Accesorio de Temporada">Accesorio de Temporada</option>
                  </select>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {!success && (
          <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-between items-center">
            {step === 2 && (
              <button onClick={() => setStep(1)} type="button" className="text-gray-500 font-bold hover:text-foreground">Volver</button>
            )}
            <button 
              type={step === 1 ? "button" : "submit"}
              form={step === 2 ? "booking-form" : undefined}
              disabled={!selectedTime || !selectedDate || (step === 1 && !selectedTime) || isPending}
              onClick={() => {
                if (step === 1) setStep(2);
              }}
              className="ml-auto bg-foreground hover:bg-primary text-white px-8 py-3 rounded-full font-bold shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isPending && step === 2 ? <Loader2 className="animate-spin" size={18} /> : null}
              {step === 1 ? "Continuar" : isPending ? "Confirmando..." : "Confirmar Reserva"}
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
}
