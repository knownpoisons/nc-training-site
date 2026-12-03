"use server";

import { getSupabaseServer } from "@/lib/supabase";
import { isAdminAuthed, isTeamAuthed } from "./auth";
import { currentRound, LEVEL_CLIENT, validateLevel, type LevelAnswers, type LevelRow } from "../_data/level";

export type LevelResult = { ok: true; level: number } | { ok: false; reason: "auth" | "invalid" | "nodb" | "error" };

/** Saves one AI level check-in to nc_ai_level (service role; RLS on, no policies).
 *  If it can't be stored, the answer is logged server-side so nothing is lost. */
export async function submitLevel(a: LevelAnswers): Promise<LevelResult> {
  if (!(await isTeamAuthed())) return { ok: false, reason: "auth" };
  const v = validateLevel(a, currentRound().id);
  if (!v.ok) return { ok: false, reason: "invalid" };
  const sb = getSupabaseServer();
  if (!sb) {
    console.warn("[two-palms] level not stored (no database)", JSON.stringify(v.row));
    return { ok: false, reason: "nodb" };
  }
  const { error } = await sb.from("nc_ai_level").insert(v.row);
  if (error) {
    console.error("[two-palms] level insert failed", error.message, JSON.stringify(v.row));
    return { ok: false, reason: "error" };
  }
  return { ok: true, level: v.row.level as number };
}

export type LevelDbRow = LevelRow & { id: number; created_at: string };

/** Admin only. Empty when not admin or no database (or the table isn't created yet). */
export async function readLevels(): Promise<{ rows: LevelDbRow[]; missing: boolean }> {
  if (!(await isAdminAuthed())) return { rows: [], missing: false };
  const sb = getSupabaseServer();
  if (!sb) return { rows: [], missing: false };
  const { data, error } = await sb.from("nc_ai_level").select("*").eq("client", LEVEL_CLIENT).order("created_at", { ascending: true });
  if (error) { console.error("[two-palms] level read failed", error.message); return { rows: [], missing: true }; }
  return { rows: (data ?? []) as LevelDbRow[], missing: false };
}
