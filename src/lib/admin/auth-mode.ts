export type AuthMode = "supabase" | "dev" | "disabled";

/**
 * - "supabase": real logins by email link (production). Needs the Supabase URL, the public
 *   anon key AND the server-only service role key (used to create allowlisted admins, so
 *   public sign-up can stay switched off in Supabase).
 * - "dev": a no-password login for building on a local computer ONLY.
 *   It can never turn on when a real database, Supabase or Vercel is configured.
 * - "disabled": admin area unavailable.
 */
/**
 * The three Supabase settings, under either naming: the classic one (anon / service_role) or the newer
 * one Supabase and Vercel's integration may use (publishable / secret). The secret key stays server-only.
 */
export function supabaseKeys(env: Record<string, string | undefined> = process.env) {
  return {
    url: env.NEXT_PUBLIC_SUPABASE_URL || env.SUPABASE_URL || "",
    anonKey: env.NEXT_PUBLIC_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_ANON_KEY || "",
    serviceKey: env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SECRET_KEY || "",
  };
}

export function resolveAuthMode(env: Record<string, string | undefined>): AuthMode {
  const k = supabaseKeys(env);
  if (k.url && k.anonKey && k.serviceKey) return "supabase";
  const realEnvironment = !!(env.DATABASE_URL || env.POSTGRES_URL || env.VERCEL || env.VERCEL_ENV || k.url);
  if (env.ADMIN_DEV_LOGIN === "1" && !realEnvironment) return "dev";
  return "disabled";
}
