/** AI level check-in, based on Every's Eight Levels of AI Adoption.
 *  Claude reads each person's own past chats and fills in a fixed card; they paste the card here.
 *  Same prompt, same 4-week window, every round, so rounds compare. */

export const LEVEL_CLIENT = "two-palms";

/** Rounds, in order. A submission lands in the latest round whose start has passed. */
export const LEVEL_ROUNDS: { id: string; label: string; start_iso: string }[] = [
  { id: "2026-12-before", label: "Dec 2026 · Before Session 6", start_iso: "2026-11-01T00:00:00+11:00" },
  { id: "2026-12-s8", label: "Session 8", start_iso: "2026-12-17T00:00:00+11:00" },
  { id: "2027-01", label: "Jan 2027", start_iso: "2027-01-19T00:00:00+11:00" },
];

export function currentRound(now = new Date()) {
  let r = LEVEL_ROUNDS[0];
  for (const x of LEVEL_ROUNDS) if (now.getTime() >= new Date(x.start_iso).getTime()) r = x;
  return r;
}
export const roundLabel = (id: string) => LEVEL_ROUNDS.find((r) => r.id === id)?.label ?? id;

export const LEVELS = ["Chatbot", "Copilot", "Agent", "Autopilot", "Workflows", "Assistant", "Multi-agent", "Orchestrator"];

export const LEVEL_PROMPT = `Assess my current level of AI use, based on Every's Eight Levels of AI Adoption. A higher level isn't better. I want an honest read.

The levels:
1 Chatbot: I ask, it answers.
2 Copilot: AI works inside the app I'm already in.
3 Agent: I give it a multi-step task. It uses tools or files and checks in with me.
4 Autopilot: I hand over a whole task and review the finished result.
5 Workflows: I use saved instructions, skills or review steps to make it reliable.
6 Assistant: it does recurring work on a schedule without me asking.
7 Multi-agent: I manage several AI jobs running at once.
8 Orchestrator: a manager AI hands out work to other AIs and only brings me the big decisions.

How to assess me:
- Search my past chats from the last four weeks first. Answer the assessment yourself from what you find: what I asked for, how much context I gave, what you did with tools and files, how much I checked your work, and whether anything repeats without me starting it.
- Judge me on what I did repeatedly, not on things I tried once.
- If you can't search my past chats, tell me, and say I should turn on Search and reference chats in Settings. Don't guess.
- If you find fewer than five real work chats, ask me up to two short questions, one at a time, before you decide.

Then give me two sentences on the evidence you used, and this card exactly, filled in. Numbers only where it asks for a number.

LEVEL:
RANGE: (lowest to highest across my work, e.g. 1-3)
CONFIDENCE: (high / medium / low)
WORK CHATS, LAST 4 WEEKS: (estimate)
CHATS USING CONNECTORS OR FILES: (estimate)
ARTIFACTS BUILT: (estimate)
SKILLS USED: (names, or none)
DOING WELL:
HOLDING ME BACK:
TRY THIS WEEK: (one small, low-risk task)`;

export interface ParsedCard {
  level: number | null; range_low: number | null; range_high: number | null; confidence: string | null;
  work_chats: number | null; connector_chats: number | null; artifacts: number | null;
  skills_used: string | null; doing_well: string | null; holding_back: string | null; try_this: string | null;
}

const KEYS: [keyof ParsedCard | "range", RegExp][] = [
  ["level", /^level$/],
  ["range", /^range$/],
  ["confidence", /^confidence$/],
  ["work_chats", /^work chats/],
  ["connector_chats", /^chats using/],
  ["artifacts", /^artifacts/],
  ["skills_used", /^skills/],
  ["doing_well", /^doing well/],
  ["holding_back", /^holding/],
  ["try_this", /^try this/],
];

const firstInt = (s: string | undefined) => {
  if (!s) return null;
  const m = s.match(/\d+/);
  return m ? parseInt(m[0], 10) : null;
};

/** Reads Claude's card. Tolerant of markdown (**LEVEL:**, bullets), "~40", "Level 3 (Agent)". */
export function parseCard(card: string): ParsedCard {
  const raw: Record<string, string> = {};
  let last: string | null = null;
  for (const line0 of card.split(/\r?\n/)) {
    const line = line0.replace(/^[\s>*\-•#]+/, "").replace(/\*\*/g, "").trim();
    if (!line) continue;
    const m = line.match(/^([A-Za-z ,0-9]+?)\s*:\s*(.*)$/);
    const key = m ? KEYS.find(([, re]) => re.test(m[1].trim().toLowerCase()))?.[0] : undefined;
    if (m && key) { raw[key] = m[2].trim(); last = key; }
    else if (last && ["doing_well", "holding_back", "try_this", "skills_used"].includes(last)) raw[last] = `${raw[last]} ${line}`.trim();
  }
  const clean = (s?: string) => (s && s.trim() ? s.trim().slice(0, 600) : null);
  const lv = firstInt(raw.level);
  const rm = raw.range?.match(/(\d+)\D+(\d+)/);
  const rl = rm ? parseInt(rm[1], 10) : firstInt(raw.range);
  const rh = rm ? parseInt(rm[2], 10) : rl;
  const ok = (n: number | null) => (n !== null && n >= 1 && n <= 8 ? n : null);
  const conf = raw.confidence?.toLowerCase().match(/high|medium|low/)?.[0] ?? null;
  return {
    level: ok(lv), range_low: ok(rl), range_high: ok(rh), confidence: conf,
    work_chats: firstInt(raw.work_chats), connector_chats: firstInt(raw.connector_chats), artifacts: firstInt(raw.artifacts),
    skills_used: clean(raw.skills_used), doing_well: clean(raw.doing_well), holding_back: clean(raw.holding_back), try_this: clean(raw.try_this),
  };
}

export interface LevelAnswers { name?: string; card?: string; skills_installed?: string; scheduled_tasks?: string; sound_right?: string }
export const SOUND_RIGHT = ["Yes", "Not quite"] as const;

export type LevelRow = ParsedCard & {
  client: string; round: string; name: string; skills_installed: number; scheduled_tasks: number; sound_right: string; card: string;
};

const count = (s?: string) => {
  if (s === undefined || s.trim() === "") return null;
  const n = Number(s);
  return Number.isInteger(n) && n >= 0 && n <= 99 ? n : null;
};

export function validateLevel(a: LevelAnswers, round: string): { ok: true; row: LevelRow } | { ok: false } {
  const name = (a.name ?? "").trim().slice(0, 80);
  const card = (a.card ?? "").trim().slice(0, 6000);
  const si = count(a.skills_installed);
  const st = count(a.scheduled_tasks);
  const sr = SOUND_RIGHT.find((x) => x === a.sound_right);
  if (!name || card.length < 10 || si === null || st === null || !sr) return { ok: false };
  const p = parseCard(card);
  if (p.level === null) return { ok: false };
  return { ok: true, row: { ...p, client: LEVEL_CLIENT, round, name, skills_installed: si, scheduled_tasks: st, sound_right: sr, card } };
}
