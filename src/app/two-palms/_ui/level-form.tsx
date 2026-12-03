"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import { LEVELS, parseCard, SOUND_RIGHT, type LevelAnswers } from "../_data/level";
import { submitLevel } from "../_lib/level";

const DRAFT = "tp-level-draft";

export function LevelForm() {
  const [a, setA] = useState<LevelAnswers>({});
  const [done, setDone] = useState<number | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => {
    const t = setTimeout(() => {
      try { const d = JSON.parse(localStorage.getItem(DRAFT) || "null"); if (d && typeof d === "object") setA(d); } catch {}
    }, 0);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => { try { if (done === null) localStorage.setItem(DRAFT, JSON.stringify(a)); } catch {} }, [a, done]);

  const set = (k: keyof LevelAnswers, v: string) => setA((p) => ({ ...p, [k]: v }));
  const p = useMemo(() => parseCard(a.card ?? ""), [a.card]);
  const isCount = (s?: string) => s !== undefined && /^\d{1,2}$/.test(s.trim());
  const ok = !!a.name?.trim() && p.level !== null && isCount(a.skills_installed) && isCount(a.scheduled_tasks) && !!a.sound_right;

  if (done !== null) {
    return (
      <div className="t-body">
        <p className="lab-x">Sent</p>
        <h2 className="form-q" tabIndex={-1}>Level {done} · {LEVELS[done - 1]}. Thanks.</h2>
        <p className="tp">Your card goes to Jem only. We run the same check again at Session 8 and in January, to see what&rsquo;s changed. Try the &ldquo;Try this week&rdquo; task before Wednesday.</p>
        <div className="acts"><Link className="btn btn--pri" href="/two-palms">Back to the hub</Link><Link className="btn btn--sec" href="/two-palms/foundations/6">Session 6</Link></div>
      </div>
    );
  }

  const send = () => {
    if (!ok) return;
    setErr(null);
    start(async () => {
      try {
        const r = await submitLevel(a);
        if (r.ok) { setDone(r.level); try { localStorage.removeItem(DRAFT); } catch {} return; }
        setErr(r.reason === "invalid" ? "Something's missing. Check the card has a LEVEL line, and both numbers are filled in." : "That didn't save. Your answers are kept in this browser: try again in a minute, or tell Jem in #tpm_ai_training.");
      } catch {
        setErr("That didn't save. Your answers are kept in this browser: try again in a minute, or tell Jem in #tpm_ai_training.");
      }
    });
  };

  return (
    <div className="t-body lvf">
      <label className="lvf-l" htmlFor="lv-name">Your name</label>
      <input id="lv-name" className="fld" style={{ maxWidth: 420 }} autoComplete="name" placeholder="First and last" value={a.name ?? ""} onChange={(e) => set("name", e.target.value)} />

      <label className="lvf-l" htmlFor="lv-card">Paste Claude&rsquo;s card</label>
      <textarea id="lv-card" className="fld" style={{ minHeight: 220, fontFamily: "var(--mono, monospace)", fontSize: 13 }} placeholder={"LEVEL: \nRANGE: \nCONFIDENCE: \n…"} value={a.card ?? ""} onChange={(e) => set("card", e.target.value)} />
      {a.card?.trim() ? (
        p.level !== null
          ? <p className="note mono" style={{ marginTop: 8 }}>Read it: Level {p.level} · {LEVELS[p.level - 1]}{p.range_low ? ` · range ${p.range_low}–${p.range_high}` : ""}{p.confidence ? ` · ${p.confidence} confidence` : ""}</p>
          : <p className="err" style={{ marginTop: 8 }}>Can&rsquo;t find a LEVEL line with a number from 1 to 8. Paste the whole card.</p>
      ) : null}

      <div className="lvf-row">
        <div>
          <label className="lvf-l" htmlFor="lv-si">Skills installed</label>
          <input id="lv-si" className="fld" inputMode="numeric" style={{ maxWidth: 120 }} placeholder="0" value={a.skills_installed ?? ""} onChange={(e) => set("skills_installed", e.target.value.replace(/\D/g, "").slice(0, 2))} />
          <p className="note">Customize, then Skills. Count the ones switched on.</p>
        </div>
        <div>
          <label className="lvf-l" htmlFor="lv-st">Scheduled tasks running</label>
          <input id="lv-st" className="fld" inputMode="numeric" style={{ maxWidth: 120 }} placeholder="0" value={a.scheduled_tasks ?? ""} onChange={(e) => set("scheduled_tasks", e.target.value.replace(/\D/g, "").slice(0, 2))} />
          <p className="note">Left sidebar, Scheduled. None yet? Put 0.</p>
        </div>
      </div>

      <p className="lvf-l" id="lv-sr">Does the card sound right?</p>
      <div className="opts" role="radiogroup" aria-labelledby="lv-sr">
        {SOUND_RIGHT.map((o) => (
          <button key={o} type="button" role="radio" className="opt" aria-checked={a.sound_right === o} onClick={() => set("sound_right", o)}>
            <span className="ok" aria-hidden="true" />{o}
          </button>
        ))}
      </div>

      {err ? <p className="err" role="alert">{err}</p> : null}
      <div className="form-nav">
        <button type="button" className="btn btn--hot" disabled={!ok || pending} onClick={send}>{pending ? "Sending" : "Send to Jem"}</button>
        <span className="hint">Saved in this browser as you go.</span>
      </div>
    </div>
  );
}
