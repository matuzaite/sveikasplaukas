import { createClient } from "@supabase/supabase-js";

// Supabase client using the publishable key. It respects Row Level Security
// (RLS), so it is safe to use anywhere. The env vars are prefixed with
// NEXT_PUBLIC_, so this works in both client components and server code.
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
);
