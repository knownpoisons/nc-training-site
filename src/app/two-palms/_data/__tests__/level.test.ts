import { describe, expect, it } from "vitest";
import { currentRound, parseCard, validateLevel } from "../level";

const CARD = `Based on your chats, you mostly brief Claude well but drive every step.

**LEVEL:** 3 (Agent)
**RANGE:** 1-4
**CONFIDENCE:** Medium
- WORK CHATS, LAST 4 WEEKS: ~40
- CHATS USING CONNECTORS OR FILES: about 15
- ARTIFACTS BUILT: 3
- SKILLS USED: Expert panel, client WIP wrap-up
- DOING WELL: You give real context
  and you check the work.
- HOLDING ME BACK: You restart from scratch each time.
- TRY THIS WEEK: Turn your Friday WIP prep into a scheduled task.`;

describe("parseCard", () => {
  it("reads a markdown card", () => {
    const p = parseCard(CARD);
    expect(p).toMatchObject({ level: 3, range_low: 1, range_high: 4, confidence: "medium", work_chats: 40, connector_chats: 15, artifacts: 3 });
    expect(p.skills_used).toBe("Expert panel, client WIP wrap-up");
    expect(p.doing_well).toBe("You give real context and you check the work.");
    expect(p.try_this).toContain("scheduled task");
  });
  it("handles a single-number range and junk", () => {
    const p = parseCard("LEVEL: 2\nRANGE: 2\nCONFIDENCE: low\nARTIFACTS BUILT: none");
    expect(p).toMatchObject({ level: 2, range_low: 2, range_high: 2, confidence: "low", artifacts: null });
  });
  it("rejects levels outside 1-8", () => {
    expect(parseCard("LEVEL: 12").level).toBeNull();
  });
});

describe("validateLevel", () => {
  const good = { name: "Test Person", card: CARD, skills_installed: "2", scheduled_tasks: "0", sound_right: "Yes" };
  it("accepts a full answer", () => {
    const v = validateLevel(good, "2026-12-before");
    expect(v.ok).toBe(true);
    if (v.ok) expect(v.row).toMatchObject({ level: 3, skills_installed: 2, scheduled_tasks: 0, client: "two-palms" });
  });
  it("needs a readable level, a name and both counts", () => {
    expect(validateLevel({ ...good, card: "no card here at all" }, "r").ok).toBe(false);
    expect(validateLevel({ ...good, name: " " }, "r").ok).toBe(false);
    expect(validateLevel({ ...good, scheduled_tasks: "" }, "r").ok).toBe(false);
    expect(validateLevel({ ...good, sound_right: "Maybe" }, "r").ok).toBe(false);
  });
});

describe("currentRound", () => {
  it("picks the latest started round", () => {
    expect(currentRound(new Date("2026-12-05T00:00:00Z")).id).toBe("2026-12-before");
    expect(currentRound(new Date("2026-12-23T00:00:00Z")).id).toBe("2026-12-s8");
    expect(currentRound(new Date("2027-02-01T00:00:00Z")).id).toBe("2027-01");
  });
});
