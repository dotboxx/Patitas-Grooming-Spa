"use server";

import { supabaseAdmin, supabasePublic } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

type AppointmentStatus = "Pendiente" | "Confirmado" | "Completado";

export async function updateAppointmentStatus(id: string, status: AppointmentStatus) {
  const { error } = await supabaseAdmin
    .from("appointments")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error("Error updating status:", error);
    throw new Error("No se pudo actualizar el estado de la cita");
  }

  // Revalidar la ruta admin para refrescar los datos
  revalidatePath("/admin");
}

export async function getBookedSlots(date: string) {
  // Usar supabaseAdmin porque RLS bloquea SELECT a usuarios anónimos. 
  // Esto es seguro porque solo devolvemos las horas ocupadas como un array de strings (sin datos personales).
  const { data, error } = await supabaseAdmin
    .from("appointments")
    .select("appointment_time, duration_minutes")
    .eq("appointment_date", date);

  if (error || !data) return [];

  const occupiedSlots: string[] = [];

  data.forEach((app) => {
    // app.appointment_time viene como "10:00:00", lo cortamos a "10:00"
    const startTime = app.appointment_time.slice(0, 5);
    occupiedSlots.push(startTime);

    if (app.duration_minutes === 60) {
      // Si dura 60 mins, calcular el siguiente slot (ej. 10:00 -> 10:30)
      const [hours, minutes] = startTime.split(":").map(Number);
      let nextHours = hours;
      let nextMinutes = minutes + 30;
      if (nextMinutes >= 60) {
        nextHours += 1;
        nextMinutes -= 60;
      }
      const nextTimeStr = `${nextHours.toString().padStart(2, "0")}:${nextMinutes.toString().padStart(2, "0")}`;
      occupiedSlots.push(nextTimeStr);
    }
  });

  return occupiedSlots;
}

export async function createAppointment(formData: FormData) {
  const client_name = formData.get("client_name") as string;
  const pet_name = formData.get("pet_name") as string;
  let phone = formData.get("phone") as string;
  const service = formData.get("service") as string;
  const appointment_date = formData.get("appointment_date") as string;
  const appointment_time = formData.get("appointment_time") as string;
  const pet_size = formData.get("pet_size") as string || "Pequeño";

  const duration_minutes = pet_size === "Grande" ? 60 : 30;

  // Formatear el número de Ecuador (09... -> 5939...)
  phone = phone.replace(/\D/g, ""); // Eliminar espacios o caracteres raros
  if (phone.startsWith("09") && phone.length === 10) {
    phone = "593" + phone.slice(1);
  }

  // Insertar como public anon. El RLS debe estar habilitado para permitir INSERTS.
  const { error } = await supabasePublic
    .from("appointments")
    .insert([
      {
        client_name,
        pet_name,
        phone,
        service,
        appointment_date,
        appointment_time,
        pet_size,
        duration_minutes,
        status: "Pendiente"
      }
    ]);

  if (error) {
    console.error("Error creating appointment:", error);
    return { error: "Hubo un problema al agendar la cita. Inténtalo de nuevo." };
  }

  return { success: true };
}

export async function deleteAppointment(id: string) {
  const { error } = await supabaseAdmin
    .from("appointments")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting appointment:", error);
    throw new Error("No se pudo eliminar la cita");
  }

  revalidatePath("/admin");
}
