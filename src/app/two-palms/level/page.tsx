import { currentRound, LEVEL_PROMPT } from "../_data/level";
import { Bento, Lab, PageTitle, Tile } from "../_ui/b";
import { CopyButton } from "../_ui/bits";
import { LevelForm } from "../_ui/level-form";

export const metadata = { title: "Your AI level" };

const STEPS = [
  ["Copy the prompt", "One click, below."],
  ["Open a new chat", "In Claude, outside any project, so it can see all your chats."],
  ["Paste and send", "Claude reads your last four weeks of chats and fills in a card. If it asks a question or two, answer them."],
  ["Paste the card here", "Plus two numbers you can check in ten seconds. Done."],
];

export default function Page() {
  const round = currentRound();
  return (
    <>
      <PageTitle back={{ href: "/two-palms/foundations/6", label: "Session 6" }} title="Your AI level" lede="A two-minute check-in. Claude does the work: it reads your own chats and tells you where you are." right={<span className="mono">{round.label}</span>} />
      <Bento>
        <Tile span={3} hue="orange" label="How it works">
          <Lab l="How it works" r="About 2 minutes" hot />
          <ol className="lvs">
            {STEPS.map(([t, d], i) => (
              <li key={t}><span className="lvs-n mono">{String(i + 1).padStart(2, "0")}</span><b>{t}</b><span>{d}</span></li>
            ))}
          </ol>
          <div className="lv-prompt">
            <pre>{LEVEL_PROMPT}</pre>
            <CopyButton text={LEVEL_PROMPT} label="Copy the prompt" className="btn btn--hot" />
          </div>
        </Tile>
        <Tile label="Good to know" className="fM">
          <Lab l="Good to know" r="Private" />
          <div className="t-body">
            <p className="tp"><b>Higher isn&rsquo;t better.</b> Most of the team will land between 1 and 3, and that&rsquo;s right for most work. It&rsquo;s a temperature check, not a test.</p>
            <p className="tp" style={{ marginTop: 10 }}><b>Only the card comes to Jem.</b> Claude reads your chats on your own account. Nobody else sees them.</p>
            <p className="tp" style={{ marginTop: 10 }}><b>Claude says it can&rsquo;t search your chats?</b> Settings, then turn on Search and reference chats. Start a new chat and run it again.</p>
            <p className="tp" style={{ marginTop: 10 }}>We run the same check at Session 8 and again in January, so you can see what&rsquo;s changed.</p>
            <p className="note" style={{ marginTop: 10 }}>Based on Every&rsquo;s Eight Levels of AI Adoption.</p>
          </div>
        </Tile>
        <Tile span="F" label="Send your card">
          <Lab l="Send your card" r={round.label} />
          <LevelForm />
        </Tile>
      </Bento>
    </>
  );
}
