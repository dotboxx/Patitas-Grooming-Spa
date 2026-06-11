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

export async function createAppointment(formData: FormData) {
  const client_name = formData.get("client_name") as string;
  const pet_name = formData.get("pet_name") as string;
  let phone = formData.get("phone") as string;
  const service = formData.get("service") as string;
  const appointment_date = formData.get("appointment_date") as string;
  const appointment_time = formData.get("appointment_time") as string;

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
        status: "Pendiente"
      }
    ]);

  if (error) {
    console.error("Error creating appointment:", error);
    return { error: "Hubo un problema al agendar la cita. Inténtalo de nuevo." };
  }

  // Si quisiéramos mostrar el bloque ocupado de inmediato en el calendario público:
  // (Aunque en la vida real, lo mejor es consultar las horas ocupadas desde una API route)
  return { success: true };
}
