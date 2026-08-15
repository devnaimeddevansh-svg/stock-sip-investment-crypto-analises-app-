import { createServerSupabaseClient, DEV_USER, isSupabaseConfigured } from "@/lib/supabase/client";
import { prisma, isDatabaseConfigured } from "@/lib/db/prisma";

export interface AuthUser {
  id: string;
  email: string;
}

export async function getCurrentUser(): Promise<AuthUser | null> {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.DEV_AUTH_BYPASS === "true"
  ) {
    return DEV_USER;
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    if (process.env.NODE_ENV === "development") {
      return DEV_USER;
    }
    return null;
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  return { id: user.id, email: user.email ?? "" };
}

export async function requireUser(): Promise<AuthUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  return user;
}

export async function ensureUserInDatabase(user: AuthUser) {
  if (!isDatabaseConfigured() || !prisma) return null;

  return prisma.user.upsert({
    where: { id: user.id },
    create: {
      id: user.id,
      email: user.email,
      profile: {
        create: {
          preferredCurrency: "USD",
        },
      },
      preferences: {
        create: {},
      },
    },
    update: { email: user.email },
  });
}

export function isAuthConfigured(): boolean {
  return isSupabaseConfigured() || process.env.NODE_ENV === "development";
}
