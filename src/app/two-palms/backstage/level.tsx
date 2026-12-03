import Link from "next/link";
import { LEVEL_ROUNDS, LEVELS, roundLabel } from "../_data/level";
import type { LevelDbRow } from "../_lib/level";

const n = (x: number | null | undefined) => (x === null || x === undefined ? "–" : String(x));

/** Latest card per person per round. */
function byPerson(rows: LevelDbRow[]) {
  const people = new Map<string, { name: string; rounds: Record<string, LevelDbRow> }>();
  for (const r of rows) {
    const k = r.name.trim().toLowerCase();
    const p = people.get(k) ?? { name: r.name.trim(), rounds: {} };
    p.rounds[r.round] = r; // rows arrive oldest first, so later ones win
    people.set(k, p);
  }
  return [...people.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function LevelBoard({ rows, missing, persisted }: { rows: LevelDbRow[]; missing: boolean; persisted: boolean }) {
  const people = byPerson(rows);
  const used = LEVEL_ROUNDS.filter((r) => rows.some((x) => x.round === r.id));
  const latest = used[used.length - 1];
  const latestRows = latest ? people.map((p) => p.rounds[latest.id]).filter(Boolean) : [];
  const dist = LEVELS.map((l, i) => ({ label: `${i + 1} · ${l}`, n: latestRows.filter((r) => r.level === i + 1).length }));
  const avg = latestRows.length ? (latestRows.reduce((s, r) => s + (r.level ?? 0), 0) / latestRows.length).toFixed(1) : "–";
  const offRead = latestRows.filter((r) => r.sound_right !== "Yes").length;
  const cell = (r?: LevelDbRow) => r
    ? <><b>L{r.level}</b> <span className="tp-mute">{r.range_low}–{r.range_high} · {r.confidence ?? "?"}</span><br /><span className="mono" style={{ fontSize: 12 }}>{n(r.work_chats)} chats · {n(r.connector_chats)} conn · {n(r.artifacts)} art · {r.skills_installed} sk · {r.scheduled_tasks} sched{r.sound_right !== "Yes" ? " · ⚑" : ""}</span></>
    : <span className="tp-mute">–</span>;

  return (
    <div>
      <h2 className="tp-h2" style={{ marginBottom: 6 }}>AI level</h2>
      <p className="tp-small tp-mute" style={{ marginBottom: 16 }}>Each person runs one prompt; Claude reads their last four weeks of chats and fills in a card. Same prompt every round, so rounds compare. Rounds: {LEVEL_ROUNDS.map((r) => r.label).join(" · ")}. Team link: <Link href="/two-palms/level" style={{ textDecoration: "underline" }}>/two-palms/level</Link></p>
      {!persisted ? <p className="tp-note">Answers aren&rsquo;t being stored right now (no database). Tell Jem.</p> : null}
      {missing ? <p className="tp-note">The table isn&rsquo;t set up yet: run supabase/migrations/013_nc_ai_level.sql in the Supabase SQL editor.</p> : null}

      <div className="tp-stat-strip" style={{ marginBottom: 16 }}>
        <div className="tp-stat"><div className="tp-stat-n">{String(latestRows.length).padStart(2, "0")}</div><div className="tp-stat-l">in, {latest ? latest.label : "no round yet"}</div></div>
        <div className="tp-stat"><div className="tp-stat-n">{avg}</div><div className="tp-stat-l">average level</div></div>
        <div className="tp-stat"><div className="tp-stat-n">{String(offRead).padStart(2, "0")}</div><div className="tp-stat-l">said &ldquo;not quite&rdquo;</div></div>
      </div>

      <div className="t" style={{ minWidth: 0, marginBottom: 16 }}>
        <div className="lab"><span className="lab-l">Levels{latest ? `, ${latest.label}` : ""}</span><span className="lab-r">{String(latestRows.length).padStart(2, "0")}</span></div>
        <ul className="bars">
          {dist.map((d) => (
            <li key={d.label}><span>{d.label}</span><span className="mono">{d.n}</span><span className="bar"><i style={{ width: `${latestRows.length ? (d.n / latestRows.length) * 100 : 0}%` }} /></span></li>
          ))}
        </ul>
      </div>

      <div className="t" style={{ marginBottom: 16 }}>
        <div className="lab"><span className="lab-l">Progress, per person</span><span className="lab-r">{String(people.length).padStart(2, "0")}</span></div>
        {people.length === 0 ? <p className="tp" style={{ marginTop: 12 }}>No cards yet.</p> : (
          <div className="scroll-x">
            <table className="answers">
              <thead><tr><th>Name</th>{LEVEL_ROUNDS.map((r) => <th key={r.id}>{r.label}</th>)}</tr></thead>
              <tbody>{people.map((p) => <tr key={p.name}><td>{p.name}</td>{LEVEL_ROUNDS.map((r) => <td key={r.id}>{cell(p.rounds[r.id])}</td>)}</tr>)}</tbody>
            </table>
          </div>
        )}
        <p className="note" style={{ marginTop: 8 }}>conn = chats using connectors or files · art = artifacts built · sk = skills installed · sched = scheduled tasks running · ⚑ = they said the card didn&rsquo;t sound right. Chat counts are Claude&rsquo;s estimates; skills and scheduled tasks are their own count.</p>
      </div>

      <div className="t">
        <div className="lab"><span className="lab-l">Every card</span><span className="lab-r">{String(rows.length).padStart(2, "0")}</span></div>
        {rows.length === 0 ? <p className="tp" style={{ marginTop: 12 }}>No cards yet.</p> : (
          <div className="scroll-x">
            <table className="answers">
              <thead><tr><th>When</th><th>Round</th><th>Name</th><th>Level</th><th>Skills used</th><th>Doing well</th><th>Holding them back</th><th>Try this week</th><th>Sound right?</th></tr></thead>
              <tbody>
                {[...rows].reverse().map((r) => (
                  <tr key={r.id}>
                    <td className="mono">{new Date(r.created_at).toLocaleString("en-AU", { timeZone: "Australia/Sydney", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}</td>
                    <td>{roundLabel(r.round)}</td><td>{r.name}</td><td className="mono">L{r.level}</td><td>{r.skills_used}</td><td>{r.doing_well}</td><td>{r.holding_back}</td><td>{r.try_this}</td><td>{r.sound_right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
