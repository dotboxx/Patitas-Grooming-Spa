"use client";

import { useState, useTransition } from "react";
import { MessageCircle, Clock, CheckCircle2, AlertCircle, CalendarClock, Scissors, User, CalendarDays } from "lucide-react";
import Link from "next/link";
import { updateAppointmentStatus } from "@/app/actions/appointments";
import { useRouter } from "next/navigation";

type AppointmentStatus = "Pendiente" | "Confirmado" | "Completado";

export interface Appointment {
  id: string;
  clientName: string;
  petName: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  petSize: string;
  durationMinutes: number;
  status: AppointmentStatus;
}

export default function AdminDashboardClient({ initialAppointments }: { initialAppointments: Appointment[] }) {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const handleStatusChange = async (id: string, newStatus: AppointmentStatus) => {
    // Optimistic UI Update
    setAppointments(prev => prev.map(app => app.id === id ? { ...app, status: newStatus } : app));

    startTransition(async () => {
      try {
        await updateAppointmentStatus(id, newStatus);
        router.refresh(); // Sincroniza con la base de datos real
      } catch (error) {
        alert("Error al actualizar la cita.");
        // Revertir en caso de error (requeriría recargar la página para obtener datos limpios)
        router.refresh();
      }
    });
  };

  const generateWhatsAppMessage = (app: Appointment) => {
    // Asegurarnos de limpiar el número y forzar el código de país (593) incluso si son datos viejos
    let cleanPhone = app.phone.replace(/\D/g, "");
    if (cleanPhone.startsWith("09") && cleanPhone.length === 10) {
      cleanPhone = "593" + cleanPhone.slice(1);
    }
    const text = `Hola ${app.clientName}, te escribimos de Patitas Spa 🐾 para confirmar tu cita de ${app.service} para tu mascota ${app.petName} el día ${app.date} a las ${app.time.slice(0, 5)}. ¿Nos confirmas tu asistencia?`;
    // Usamos api.whatsapp.com que es mucho más confiable para redirecciones en escritorio y web
    return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(text)}`;
  };

  const nextAppointment = [...appointments]
    .filter(a => a.status !== "Completado")
    .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime())[0];

  return (
    <div className="min-h-screen bg-gray-50/50">
      {/* Professional Admin Header */}
      <header className="bg-white border-b border-gray-200 py-4 px-6 sticky top-0 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="bg-primary text-white p-2 rounded-xl shadow-md">
              <Scissors size={24} />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl text-foreground leading-tight">Patitas Spa</span>
              <span className="text-xs text-primary font-bold uppercase tracking-wider">Admin Portal</span>
            </div>
          </Link>
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
            <User size={16} className="text-gray-600" />
            <span className="font-bold text-sm text-gray-700">Administrador</span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-10 px-6">
        
        {/* Top Dashboard Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          
          {/* Highlight: Next Appointment Panel */}
          <div className="lg:col-span-2 bg-gradient-to-br from-primary to-blue-800 rounded-3xl p-8 shadow-xl text-white relative overflow-hidden flex flex-col justify-center">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <CalendarClock size={150} />
            </div>
            <h2 className="text-blue-200 font-bold tracking-widest uppercase text-sm mb-2 flex items-center gap-2">
              <AlertCircle size={16} /> Próxima Cita Programada
            </h2>
            {nextAppointment ? (
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row md:items-end gap-4 md:gap-12 mb-6">
                  <div>
                    <div className="text-5xl font-extrabold mb-1">{nextAppointment.time}</div>
                    <div className="text-lg font-medium text-blue-100">{nextAppointment.date}</div>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
                    <div className="text-xl font-bold">{nextAppointment.petName} <span className="text-blue-200 font-normal text-base">({nextAppointment.clientName})</span></div>
                    <div className="flex items-center gap-2 mt-1 font-medium">
                      <Scissors size={16} className="text-accent" />
                      {nextAppointment.service}
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <a href={generateWhatsAppMessage(nextAppointment)} target="_blank" rel="noopener noreferrer" className="bg-[#25D366] hover:bg-[#128C7E] text-white px-6 py-3 rounded-xl font-bold shadow-lg transition-colors flex items-center justify-center gap-2">
                    <MessageCircle size={20} /> Contactar Cliente
                  </a>
                </div>
              </div>
            ) : (
              <div className="text-xl font-medium mt-4">No hay citas pendientes por atender. ¡Buen trabajo!</div>
            )}
          </div>

          {/* Quick Stats Panel */}
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 flex flex-col justify-between">
            <div>
              <h2 className="text-gray-500 font-bold uppercase text-sm mb-6 flex items-center gap-2">
                <CalendarDays size={16} /> Resumen del Día
              </h2>
              <div className="space-y-6">
                <div className="flex justify-between items-end border-b border-gray-100 pb-4">
                  <span className="text-gray-600 font-medium">Total Citas</span>
                  <span className="text-4xl font-extrabold text-foreground">{appointments.length}</span>
                </div>
                <div className="flex justify-between items-end border-b border-gray-100 pb-4">
                  <span className="text-gray-600 font-medium flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-yellow-400"></div> Pendientes</span>
                  <span className="text-3xl font-extrabold text-yellow-600">{appointments.filter(a => a.status === "Pendiente").length}</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-gray-600 font-medium flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-blue-500"></div> Confirmadas</span>
                  <span className="text-3xl font-extrabold text-primary">{appointments.filter(a => a.status === "Confirmado").length}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Professional Table */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="px-8 py-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h2 className="text-xl font-bold text-foreground">Listado General de Citas</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-200 text-gray-500">
                  <th className="px-8 py-5 font-bold text-xs uppercase tracking-wider">Fecha / Hora</th>
                  <th className="px-8 py-5 font-bold text-xs uppercase tracking-wider">Cliente & Mascota</th>
                  <th className="px-8 py-5 font-bold text-xs uppercase tracking-wider">Servicio</th>
                  <th className="px-8 py-5 font-bold text-xs uppercase tracking-wider">Estado Operativo</th>
                  <th className="px-8 py-5 font-bold text-xs uppercase tracking-wider text-right">Contacto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {appointments.map(app => (
                  <tr key={app.id} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2 font-extrabold text-foreground text-lg">
                        <Clock size={16} className="text-primary" />
                        {app.time.slice(0, 5)}
                      </div>
                      <div className="text-sm font-medium text-gray-500 ml-6">{app.date}</div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="font-bold text-foreground text-base mb-1">{app.clientName}</div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-700">
                          🐾 {app.petName}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border ${app.petSize === 'Grande' ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-blue-50 border-blue-200 text-blue-700'}`}>
                          {app.petSize} ({app.durationMinutes}m)
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className="inline-flex items-center gap-1.5 font-bold text-primary bg-primary/5 px-3 py-1.5 rounded-lg border border-primary/10">
                        <Scissors size={14} /> {app.service}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <select 
                        value={app.status}
                        onChange={(e) => handleStatusChange(app.id, e.target.value as AppointmentStatus)}
                        className={`text-sm font-bold px-4 py-2 rounded-xl border-2 focus:ring-4 focus:outline-none transition-all cursor-pointer shadow-sm appearance-none
                          ${app.status === 'Pendiente' ? 'bg-yellow-50 border-yellow-200 text-yellow-700 focus:ring-yellow-100' : 
                            app.status === 'Confirmado' ? 'bg-blue-50 border-blue-200 text-blue-700 focus:ring-blue-100' : 
                            'bg-green-50 border-green-200 text-green-700 focus:ring-green-100'}`}
                        disabled={isPending}
                      >
                        <option value="Pendiente">⏳ Pendiente</option>
                        <option value="Confirmado">✅ Confirmado</option>
                        <option value="Completado">🎉 Completado</option>
                      </select>
                    </td>
                    <td className="px-8 py-5 flex justify-end">
                      <a 
                        href={generateWhatsAppMessage(app)} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-[#25D366]/10 hover:bg-[#25D366] text-[#128C7E] hover:text-white p-3 rounded-xl transition-all flex items-center justify-center group-hover:shadow-md"
                        title="Contactar por WhatsApp"
                      >
                        <MessageCircle size={22} className="transform group-hover:scale-110 transition-transform" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {appointments.length === 0 && (
              <div className="p-16 text-center text-gray-400 font-medium">
                No hay citas registradas en la base de datos.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
