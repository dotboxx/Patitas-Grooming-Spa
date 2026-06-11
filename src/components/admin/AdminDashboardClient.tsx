"use client";

import { useState, useTransition } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { CheckCircle2, Search, Calendar, Phone, Dog, LogOut, Star, MessageSquare, AlertCircle, CalendarClock, Scissors, User, CalendarDays, MessageCircle, Clock, Trash2, Filter } from "lucide-react";
import { updateAppointmentStatus, deleteAppointment } from "@/app/actions/appointments";
import { logoutAction } from "@/app/actions/auth";
import { updateReviewStatus, deleteReview } from "@/app/actions/reviews";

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

export interface Review {
  id: string;
  owner_name: string;
  pet_name: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

export default function AdminDashboardClient({ 
  initialAppointments, 
  pendingReviews = [] 
}: { 
  initialAppointments: Appointment[],
  pendingReviews?: Review[]
}) {
  const [appointments, setAppointments] = useState<Appointment[]>(initialAppointments);
  const [reviewsState, setReviewsState] = useState<Review[]>(pendingReviews);
  const [activeTab, setActiveTab] = useState<"citas" | "reseñas">("citas");
  const [filter, setFilter] = useState<"todas" | "pendientes" | "confirmadas" | "completadas" | "ocultar_completadas">("ocultar_completadas");
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (id: string, newStatus: AppointmentStatus) => {
    startTransition(async () => {
      setAppointments(prev => prev.map(app => app.id === id ? { ...app, status: newStatus } : app));
      try {
        await updateAppointmentStatus(id, newStatus);
      } catch (error) {
        setAppointments(prev => prev.map(app => app.id === id ? { ...app, status: "Pendiente" } : app));
        alert("Error al actualizar el estado");
      }
    });
  };

  const handleDeleteAppointment = (id: string) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar esta cita permanentemente?")) return;
    
    startTransition(async () => {
      // Optimistic delete
      setAppointments(prev => prev.filter(app => app.id !== id));
      try {
        await deleteAppointment(id);
      } catch (error) {
        alert("Error al eliminar la cita");
      }
    });
  };

  const handleReviewAction = (id: string, newStatus: "approved" | "rejected") => {
    startTransition(async () => {
      setReviewsState(prev => prev.filter(r => r.id !== id));
      try {
        await updateReviewStatus(id, newStatus);
      } catch (error) {
        alert("Error al moderar la reseña");
      }
    });
  };

  const handleDeleteReview = (id: string) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar esta reseña permanentemente?")) return;
    
    startTransition(async () => {
      setReviewsState(prev => prev.filter(r => r.id !== id));
      try {
        await deleteReview(id);
      } catch (error) {
        alert("Error al eliminar la reseña");
      }
    });
  };

  const generateWhatsAppMessage = (app: Appointment) => {
    let cleanPhone = app.phone.replace(/\D/g, "");
    if (cleanPhone.startsWith("09") && cleanPhone.length === 10) {
      cleanPhone = "593" + cleanPhone.slice(1);
    } else if (!cleanPhone.startsWith("593") && cleanPhone.length === 10) {
      cleanPhone = "593" + cleanPhone;
    }
    const text = `Hola ${app.clientName}, te escribimos de Patitas Grooming Spa 🐾 para confirmar tu cita de ${app.service} para tu mascota ${app.petName} el día ${format(new Date(app.date + "T12:00:00"), "PPP", { locale: es })} a las ${app.time.slice(0, 5)}. ¿Nos confirmas tu asistencia?`;
    return `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(text)}`;
  };

  const nextAppointment = [...appointments]
    .filter(a => a.status !== "Completado")
    .sort((a, b) => new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime())[0];

  const filteredAppointments = appointments.filter(app => {
    if (filter === "todas") return true;
    if (filter === "pendientes") return app.status === "Pendiente";
    if (filter === "confirmadas") return app.status === "Confirmado";
    if (filter === "completadas") return app.status === "Completado";
    if (filter === "ocultar_completadas") return app.status !== "Completado";
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* HEADER */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm py-4 px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 group">
            <img src="/logo.png" alt="Logo" className="w-12 h-12 object-contain bg-white rounded-xl shadow-sm" />
            <div className="flex flex-col">
              <span className="font-extrabold text-xl text-foreground leading-tight">Patitas Grooming Spa</span>
              <span className="text-xs text-primary font-bold uppercase tracking-wider">Admin Portal</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full">
              <User size={16} className="text-gray-600" />
              <span className="font-bold text-sm text-gray-700">Administrador</span>
            </div>
            <button 
              onClick={() => logoutAction()}
              className="flex items-center gap-2 text-red-500 hover:bg-red-50 px-4 py-2 rounded-xl font-bold transition-colors border border-transparent hover:border-red-100"
            >
              <LogOut size={18} />
              <span className="hidden sm:inline">Cerrar Sesión</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        {/* TABS */}
        <div className="flex gap-4 mb-8 border-b border-gray-200 pb-px">
          <button 
            onClick={() => setActiveTab("citas")}
            className={`flex items-center gap-2 px-6 py-3 font-bold text-lg border-b-4 transition-colors
              ${activeTab === "citas" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <Calendar size={20} />
            Citas de Spa
          </button>
          <button 
            onClick={() => setActiveTab("reseñas")}
            className={`flex items-center gap-2 px-6 py-3 font-bold text-lg border-b-4 transition-colors relative
              ${activeTab === "reseñas" ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            <MessageSquare size={20} />
            Reseñas
            {reviewsState.length > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full absolute top-1 right-1 animate-pulse">
                {reviewsState.length}
              </span>
            )}
          </button>
        </div>

        {activeTab === "citas" ? (
          <>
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
                        <div className="text-5xl font-extrabold mb-1">{nextAppointment.time.slice(0, 5)}</div>
                        <div className="text-lg font-medium text-blue-100">{format(new Date(nextAppointment.date + "T12:00:00"), "dd MMM yyyy", { locale: es })}</div>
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
              <div className="px-8 py-6 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-gray-50/50 gap-4">
                <h2 className="text-xl font-bold text-foreground">Listado General de Citas</h2>
                <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                  
                  {/* Filtros */}
                  <div className="relative flex items-center w-full sm:w-auto">
                    <Filter className="absolute left-3 text-gray-400" size={18} />
                    <select
                      value={filter}
                      onChange={(e) => setFilter(e.target.value as any)}
                      className="bg-white border border-gray-200 rounded-xl pl-10 pr-8 py-2 w-full focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm font-bold text-gray-600 appearance-none cursor-pointer"
                    >
                      <option value="todas">Todas las citas</option>
                      <option value="ocultar_completadas">Ocultar Completadas</option>
                      <option value="pendientes">Solo Pendientes</option>
                      <option value="confirmadas">Solo Confirmadas</option>
                      <option value="completadas">Solo Completadas</option>
                    </select>
                  </div>

                  {/* Buscador */}
                  <div className="relative w-full sm:w-auto">
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                    <input type="text" placeholder="Buscar cliente..." className="bg-white border border-gray-200 rounded-xl pl-10 pr-4 py-2 w-full focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 text-sm font-medium text-foreground" />
                  </div>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50/80 border-b border-gray-200 text-gray-500">
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-wider">Fecha / Hora</th>
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-wider">Cliente & Mascota</th>
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-wider">Servicio</th>
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-wider">Estado Operativo</th>
                      <th className="px-8 py-5 font-bold text-xs uppercase tracking-wider text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredAppointments.map(app => (
                      <tr key={app.id} className="hover:bg-blue-50/30 transition-colors group">
                        <td className="px-8 py-5">
                          <div className="flex items-center gap-2 font-extrabold text-foreground text-lg">
                            <Clock size={16} className="text-primary" />
                            {app.time.slice(0, 5)}
                          </div>
                          <div className="text-sm font-medium text-gray-500 ml-6">{format(new Date(app.date + "T12:00:00"), "dd MMM yyyy", { locale: es })}</div>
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
                        <td className="px-8 py-5 flex justify-end gap-2">
                          <a 
                            href={generateWhatsAppMessage(app)} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="bg-[#25D366]/10 hover:bg-[#25D366] text-[#128C7E] hover:text-white p-3 rounded-xl transition-all flex items-center justify-center group-hover:shadow-md"
                            title="Contactar por WhatsApp"
                          >
                            <MessageCircle size={20} className="transform group-hover:scale-110 transition-transform" />
                          </a>
                          <button
                            onClick={() => handleDeleteAppointment(app.id)}
                            disabled={isPending}
                            className="bg-red-50 hover:bg-red-500 text-red-500 hover:text-white p-3 rounded-xl transition-all flex items-center justify-center group-hover:shadow-md disabled:opacity-50"
                            title="Eliminar Cita"
                          >
                            <Trash2 size={20} className="transform group-hover:scale-110 transition-transform" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredAppointments.length === 0 && (
                  <div className="p-16 text-center text-gray-400 font-medium flex flex-col items-center">
                    <Filter size={48} className="mb-4 opacity-20" />
                    No hay citas que coincidan con tu filtro actual.
                  </div>
                )}
              </div>
            </div>
          </>
        ) : (
          /* SECCIÓN DE RESEÑAS PENDIENTES */
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex justify-between items-center">
              <div>
                <h2 className="text-xl font-extrabold text-foreground">Reseñas Pendientes de Moderación</h2>
                <p className="text-gray-500 text-sm mt-1">Aprueba las reseñas para que aparezcan en la página principal.</p>
              </div>
            </div>
            <div className="p-6">
              {reviewsState.length === 0 ? (
                <div className="text-center py-16 text-gray-400">
                  <MessageSquare size={48} className="mx-auto mb-4 opacity-50" />
                  <p className="font-bold text-lg">No tienes reseñas pendientes.</p>
                  <p className="text-sm">¡Todo está al día!</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {reviewsState.map((review) => (
                    <div key={review.id} className="border-2 border-gray-100 rounded-2xl p-6 relative group">
                      
                      {/* Botón de borrar esquina superior derecha */}
                      <button
                        onClick={() => handleDeleteReview(review.id)}
                        disabled={isPending}
                        className="absolute top-4 right-4 text-gray-400 hover:text-red-500 transition-colors p-2 hover:bg-red-50 rounded-xl disabled:opacity-50"
                        title="Eliminar permanentemente"
                      >
                        <Trash2 size={20} />
                      </button>

                      <div className="flex justify-between items-start mb-4 pr-10">
                        <div>
                          <p className="font-black text-foreground text-lg">{review.pet_name}</p>
                          <p className="text-sm text-gray-500 font-medium">Dueño: {review.owner_name}</p>
                        </div>
                        <div className="flex text-accent">
                          {[...Array(review.rating)].map((_, idx) => <Star key={idx} fill="currentColor" size={16} />)}
                        </div>
                      </div>
                      <p className="text-gray-700 italic mb-6">"{review.comment}"</p>
                      <div className="flex gap-3">
                        <button 
                          onClick={() => handleReviewAction(review.id, "approved")}
                          disabled={isPending}
                          className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-xl transition-colors disabled:opacity-50 flex justify-center"
                        >
                          Aprobar Publicación
                        </button>
                        <button 
                          onClick={() => handleReviewAction(review.id, "rejected")}
                          disabled={isPending}
                          className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 font-bold py-2 rounded-xl transition-colors disabled:opacity-50 flex justify-center"
                        >
                          Descartar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
