import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Cliente Público: Para usuarios que agendan citas (Usa Anon Key, Respeta RLS)
export const supabasePublic = createClient(supabaseUrl, supabaseAnonKey);

// Cliente Servidor: EXCLUSIVO PARA ADMIN (Usa Service Role Key, Salta el RLS)
// ¡IMPORTANTE! Solo debe usarse en Server Components y Server Actions
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceRoleKey);
