"use server";

import { supabaseAdmin, supabasePublic } from "@/lib/supabase";
import { revalidatePath } from "next/cache";

export async function createReview(formData: FormData) {
  const owner_name = formData.get("owner_name") as string;
  const pet_name = formData.get("pet_name") as string;
  const comment = formData.get("comment") as string;
  const rating = parseInt(formData.get("rating") as string, 10) || 5;

  const { error } = await supabasePublic
    .from("reviews")
    .insert([
      {
        owner_name,
        pet_name,
        comment,
        rating,
        status: "pending"
      }
    ]);

  if (error) {
    console.error("Error creating review:", error);
    return { error: "Hubo un problema al enviar la reseña." };
  }

  return { success: true };
}

export async function updateReviewStatus(id: string, status: "approved" | "rejected") {
  const { error } = await supabaseAdmin
    .from("reviews")
    .update({ status })
    .eq("id", id);

  if (error) {
    console.error("Error updating review:", error);
    throw new Error("No se pudo actualizar la reseña");
  }

  // Refrescar rutas para que desaparezca del pending y aparezca en el home
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function getApprovedReviews() {
  const { data, error } = await supabasePublic
    .from("reviews")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching reviews:", error);
    return [];
  }

  return data;
}

export async function getPendingReviews() {
  const { data, error } = await supabaseAdmin
    .from("reviews")
    .select("*")
    .eq("status", "pending")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching pending reviews:", error);
    return [];
  }

  return data;
}

export async function deleteReview(id: string) {
  const { error } = await supabaseAdmin
    .from("reviews")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting review:", error);
    throw new Error("No se pudo eliminar la reseña");
  }

  revalidatePath("/admin");
  revalidatePath("/");
}
