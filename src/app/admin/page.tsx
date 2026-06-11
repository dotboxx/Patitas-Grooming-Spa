import { supabaseAdmin } from "@/lib/supabase";
import AdminDashboardClient, { Appointment } from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  // Fetch real appointments using the Service Role Key (Server-Side Only)
  const { data: dbAppointments, error } = await supabaseAdmin
    .from("appointments")
    .select("*")
    .order("appointment_date", { ascending: true })
    .order("appointment_time", { ascending: true });

  if (error) {
    console.error("Error fetching appointments:", error);
    return <div className="p-8 text-center text-red-500 font-bold">Error cargando citas.</div>;
  }

  // Map DB schema to our UI interface
  const mappedAppointments: Appointment[] = (dbAppointments || []).map(app => ({
    id: app.id,
    clientName: app.client_name,
    petName: app.pet_name,
    phone: app.phone,
    service: app.service,
    date: app.appointment_date,
    time: app.appointment_time,
    petSize: app.pet_size || "Pequeño",
    durationMinutes: app.duration_minutes || 30,
    status: app.status as Appointment["status"],
  }));

  return <AdminDashboardClient initialAppointments={mappedAppointments} />;
}
