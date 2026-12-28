import { createClient, type SupabaseClient } from "@supabase/supabase-js";

try {
  process.loadEnvFile();
} catch {
  // .env is optional when environment variables are provided by the host
}

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_ANON_KEY) in environment variables"
  );
}

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseKey);
