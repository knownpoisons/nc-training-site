import { FC, sessionTitle } from "./foundations";

// ═══════════════════════════════════════════════════════════════════════════════
// TWO PALMS HUB — all content lives here. Edit this file, push, it's live.
// Times are stored as ISO with the Sydney offset; the page localises them to
// whoever is looking (browser timezone). Nothing in this file is money, hours,
// or a staff member's name on the team side. Entities only.
// ═══════════════════════════════════════════════════════════════════════════════

export type SessionStatus = "upcoming" | "delivered" | "coming_soon";

export interface Session {
  number: number;
  title: string | null; // null = not announced yet
  phase: string;
  /** ISO 8601 with offset. Sydney is +11:00 in Nov/Dec (AEDT). */
  startsAt: string | null;
  durationMinutes: number;
  status: SessionStatus;
  provisional?: boolean; // date not yet confirmed by Two Palms
  meetUrl?: string | null;
  recordingUrl?: string | null;
  cheatSheetSlug?: string | null;
  wrapNotes?: string | null;
  homework?: string | null;
  resources?: { name: string; url: string; note?: string }[];
  prompts?: string[]; // ids from PROMPTS
}

export interface Programme {
  slug: "foundations" | "creative";
  name: string;
  tagline: string;
  status: "live" | "coming_soon";
  startsLabel: string;
  who: string;
  shape: string;
  phases: { label: string; weeks: string; blurb: string }[];
  sessions: Session[];
  officeHours: { label: string; startsAt: string | null; provisional: boolean }[];
}

export const HUB = {
  name: "Two Palms AI Hub",
  url: "https://training.notcontent.ai/two-palms",
  slackChannel: "#tpm_ai_training",
  slackUrl: "https://twopalmsmedia.slack.com/archives/C0CD6JZPVJ8",
  stance: "AI amplifies production. It doesn't replace the shoot.",
  tenEightyTen:
    "10% human brief, 80% AI execution, 10% human QA. The value lives in the two tens.",
  entities: ["Two Palms Sydney", "Two Palms Munich", "Only Sports", "Forward"],
  spotlight: {
    eyebrow: "This week",
    headline: "Coming soon",
    body: "Each week one thing someone on the team built, said or shipped lands here.",
  },
};

// ─── Foundations ────────────────────────────────────────────────────────────────
// Every word of Foundations comes from foundations-hub-content.json (see
// foundations.ts). Paste an updated JSON over that file and the overview, the
// session pages, the schedule, the form and the countdowns all follow.
export { FC as FOUNDATIONS_CONTENT, SESSIONS as FOUNDATIONS_SESSIONS } from "./foundations";

export const FOUNDATIONS: Programme = {
  slug: "foundations",
  name: FC.programme.name,
  tagline: FC.programme.through_line,
  status: "live",
  startsLabel: `Starts ${FC.sessions[0]?.when.date.replace(/ \d{4}$/, "") ?? ""}`,
  who: "Everyone. Sydney, Munich, Only Sports, Forward.",
  shape: FC.programme.summary,
  phases: FC.programme.phases.map((ph) => ({
    label: ph.name,
    weeks: ph.sessions.length > 1 ? `Sessions ${ph.sessions[0]} to ${ph.sessions[ph.sessions.length - 1]}` : `Session ${ph.sessions[0]}`,
    blurb: ph.sessions.map((n) => FC.sessions.find((s) => s.n === n)).filter(Boolean).map((s) => sessionTitle(s!)).join(", "),
  })),
  sessions: FC.sessions.map((s): Session => ({
    number: s.n,
    title: sessionTitle(s),
    phase: s.phase,
    startsAt: s.when.start_iso,
    durationMinutes: s.when.duration_min,
    status: s.status === "delivered" ? "delivered" : "upcoming",
    recordingUrl: s.recording_url,
    wrapNotes: s.wrap_notes,
  })),
  officeHours: FC.office_hours.map((o) => ({ label: o.label, startsAt: null, provisional: true })),
};

// ─── Approved team-built tools ───────────────────────────────────────────────────
// TPM Tools & Skills. Add one entry per approved skill or tool; newest last.
export interface ApprovedTool {
  name: string;
  what: string; // what it does
  forRole: string; // who it's for: a role, never a person
  how: string; // how to use it
  addedOn: string; // "Tue 8 Dec"
  href?: string;
  file?: string; // downloadable skill file under /public
  kind?: "Skill" | "Tool";
  builtBy?: string; // credit line (Jem's call to name the builder)
  steps?: string[]; // install + use steps
  pairs?: string; // how it sits next to the other skills, so nobody doubles up
  previews?: { t: string; href: string; img: string }[]; // example output (standard: every skill ships with one)
}
export const TOOLS: ApprovedTool[] = [
  {
    name: "Expert Panel: Production",
    kind: "Skill",
    what: "A pre-send check for production plans, schedules, call sheets, safety plans and budgets. Five experts score it, a Chair turns that into a confidence score, and it fixes and re-runs until it hits 95. You get a short TL;DR, the full breakdown if you ask.",
    forRole: "Producers",
    builtBy: "Mia McLaren",
    how: "Download the file. Open a new Claude chat, attach it and say: Install this as a skill. Then on any production doc, say: expert panel. Say run it again for a fresh pass.",
    steps: [
      "Download the skill file below.",
      "Open a new Claude chat, attach it and say: Install this as a skill.",
      "On any plan, schedule, call sheet, safety plan or budget, say: expert panel.",
      "Want a fresh pass? Say: run it again.",
    ],
    addedOn: "Wed 25 Nov",
    pairs: "Checks the whole document. Use it on a finished call sheet, including the weather page from Call sheet weather report.",
    file: "/two-palms/skills/expert-panel-production.md",
  },
  {
    name: "Client WIP wrap-up",
    kind: "Skill",
    what: "After a client WIP, it reads the Granola notes and drafts three things: the client recap email in your Gmail, the internal recap in the client's Slack channel, and the update to the WIP tracker (Google Sheet or Monday). Nothing sends on its own. Run it when you need it, or set it to run after every WIP.",
    forRole: "Account and project leads",
    builtBy: "Stefanie Jung",
    how: "Download the file, install it in Claude, then say: wrap up my WIP.",
    steps: [
      "Download the skill file below.",
      "Open a new Claude chat, attach it and say: Install this as a skill.",
      "First run: it asks about one client (WIP times, who gets the email, Slack channel, tracker). Answer once.",
      "After any WIP, say: wrap up my WIP for [client]. Check the drafts, then send them yourself.",
    ],
    addedOn: "Wed 25 Nov",
    pairs: "The account side, after a WIP: the client email, the Slack recap, the tracker. Turning client notes into edit steps? That\'s Feedback to edit checklist.",
    file: "/two-palms/skills/client-wip-wrap-up.md",
  },
  {
    name: "Feedback to edit checklist",
    kind: "Skill",
    what: "Pulls every piece of client feedback (brief, email, Slack, the last meeting) into one ordered, tickable list per edit, with a link back to where each note came from. It flags where sources disagree instead of guessing, checks the client's AI level, then runs a five-expert panel before you see it.",
    forRole: "Editors and producers",
    builtBy: "Matt Henning",
    how: "Download the file, install it in Claude, then say: combine the feedback into a list.",
    steps: [
      "Download the skill file below.",
      "Open a new Claude chat, attach it and say: Install this as a skill.",
      "Say: combine the feedback for [job] into a list. Point it at the brief, the thread and the meeting.",
      "Answer its open questions, then tick through the list.",
    ],
    addedOn: "Wed 2 Dec",
    pairs: "The edit side: client notes into an ordered to-do list. It runs its own panel, so you don\'t need the Expert Panel on top.",
    file: "/two-palms/skills/feedback-to-edit-checklist.md",
  },
  {
    name: "Call sheet weather report",
    kind: "Skill",
    what: "Builds the weather page that sits after the run sheet. It confirms the location, call times and which setups are indoors or out, checks more than one forecast, then gives the best window to film, the light, what to pack and when to re-check.",
    forRole: "Producers",
    builtBy: "Mia McLaren",
    how: "Download the file, install it in Claude, then say: build the weather report for [shoot].",
    steps: [
      "Download the skill file below.",
      "Open a new Claude chat, attach it and say: Install this as a skill.",
      "Say: build the weather report for [shoot]. Paste the run sheet or give it the address and times.",
      "Answer its three questions (where, when, indoor or out). Re-run it the night before for an update.",
    ],
    pairs: "Builds one page of the call sheet. When the whole call sheet's done, run Expert Panel: Production on it.",
    previews: [
      { t: "Beach shoot, dawn call", href: "/two-palms/skills/previews/weather-beach-shoot.pdf", img: "/two-palms/skills/previews/weather-beach-shoot.webp" },
      { t: "Studio shoot, heatwave", href: "/two-palms/skills/previews/weather-studio-shoot.pdf", img: "/two-palms/skills/previews/weather-studio-shoot.webp" },
    ],
    addedOn: "Wed 2 Dec",
    file: "/two-palms/skills/callsheet-weather-report.md",
  },
  {
    name: "Leadership feedback",
    kind: "Skill",
    what: "A private second read on one conversation: a draft before you send it, a thread or email you've sent, or a meeting you ran. It coaches the move, not the wording, and spots client promises that aren't agreed. Feedback stays in your chat. It never watches your Slack, email or meetings.",
    forRole: "Leadership",
    how: "Download the file, install it in Claude, then say: leadership feedback on this.",
    steps: [
      "Download the skill file below.",
      "Open a new Claude chat, attach it and say: Install this as a skill.",
      "Paste a draft, or give it a Slack link, an email or a Granola meeting, and say: leadership feedback on this.",
      "Read the TL;DR. Want more? Say: full breakdown. You send the final version yourself.",
    ],
    addedOn: "Thu 3 Dec",
    pairs: "Checks how a conversation was handled. Checking a finished document instead? That's Expert Panel: Production.",
    previews: [
      { t: "Team Slack draft", href: "/two-palms/skills/previews/leadership-feedback.pdf", img: "/two-palms/skills/previews/leadership-feedback.webp" },
    ],
    file: "/two-palms/skills/leadership-feedback.md",
  },
];

export const CREATIVE: Programme = {
  slug: "creative",
  name: "Creative Programme",
  tagline: "AI production, the Two Palms way.",
  status: "coming_soon",
  startsLabel: "From late November",
  who: "Creatives first, then account and project managers, then management.",
  shape: "Session 1 for everyone. Creatives three to four sessions. Account and project managers one and a half. Management as needed.",
  phases: [
    { label: "Divergence", weeks: "First", blurb: "More ideas, faster. References, mood boards and storyboards from a brief." },
    { label: "Convergence", weeks: "Then", blurb: "Picking, refining and extending. Campaign extension over replacement." },
    { label: "Production", weeks: "Then", blurb: "Image and video models in the real pipeline, with a creative QA gate before anything leaves." },
    { label: "Running it", weeks: "After", blurb: "The team runs AI production with a creative director reviewing." },
  ],
  sessions: [],
  officeHours: [],
};

// ─── Prompt library ─────────────────────────────────────────────────────────────
export interface Prompt {
  id: string;
  tab: "Start here" | "Beginner" | "Everyday" | "Moving work" | "Admin";
  title: string;
  when: string;
  body: string;
}

export const PROMPTS: Prompt[] = [
  {
    id: "onboarding",
    tab: "Start here",
    title: "Set up your new Claude account",
    when: "Your first chat in your Two Palms Claude account. About 10 minutes.",
    body: `I've just been given a Claude account at Two Palms Media, a social-led creative agency with offices in Sydney and Munich, plus Only Sports. Help me set it up properly for my job. I'm busy, so keep everything short and plain English, no jargon.

First, interview me. Ask one question at a time and wait for my answer:
1. My name, role and office
2. Which clients I work on
3. The 3 things I do every week that take the most time or annoy me most
4. Which tools I use day to day (Slack, Drive, Productive, Monday, Canva, Adobe, Notion, anything else)
5. How I like information given to me (short bullets, tables, a quick summary first, something else)
6. One thing I've already tried with AI that worked, and one that didn't

Then give me four things:
A. My personal preferences, written as a block I can paste into Settings > Your Claude > Instructions. Include my role, my clients, how I like answers, and "keep it short unless I ask for more".
B. Which shared client projects I should ask my account lead to add me to, based on my clients.
C. One starter task I can do in the next 10 minutes, using one of my 3 time-wasters, so I see something useful today.
D. The Two Palms house rules, in 5 lines:
- Work stuff only in this Two Palms account, never a personal one
- Client work lives in that client's shared project; start a new chat whenever you like: Claude can search your past chats, and your Drive once the Drive connector is on
- Check the client's AI level before you start, and check every fact, name and number before anything leaves the building
- Passwords, bank details and anything a client has said not to share never go in
- Not sure? Ask Claude to check it against the Two Palms AI policy, then ask the Operations Manager

Don't put any client confidential details into my personal preferences.`,
  },
  {
    id: "three-questions",
    tab: "Start here",
    title: "Find the first thing to fix",
    when: "Once you're set up. Speak it, don't type it.",
    body: `I want to find the first part of my job to hand to you. Interview me, one question at a time:
1. What's the most time-consuming repetitive thing I do, daily, weekly or monthly?
2. What's the most costly, where money or outside people change hands?
3. What's the most annoying, even if it's quick?
Then pick the one you'd start with, explain why in two lines, and tell me what you need from me to do it. Don't build anything yet.`,
  },
  {
    id: "beginner-speed-up",
    tab: "Beginner",
    title: "Speed up my computer",
    when: "See Claude work on your computer. Needs the Claude desktop app with computer use switched on. About 15 minutes.",
    body: `Help me speed up my computer. I'm not technical, so be kind and gentle, keep explanations short and tell me how each change will help me. First, list the background services and startup programs that are running, and mark which ones look safe to switch off and which I should keep, and why. Never touch anything to do with security, antivirus, VPN, backups, device management or software licences (Adobe, Microsoft), and if you're unsure what something is, mark it "keep". Don't change or remove anything until I've approved your list, and tell me how to undo each change. You're done when the approved items are switched off and you've given me a short summary of what changed.`,
  },
  {
    id: "beginner-downloads",
    tab: "Beginner",
    title: "Tidy my Downloads folder",
    when: "See Claude sort real files for you. Needs the Claude desktop app. About 10 minutes.",
    body: `My Downloads folder is a mess. I'm not technical, so keep it simple. Look through it and suggest a handful of folders to sort everything into (for example by client, by type or by month), and show me which files would go where. Don't move or delete anything until I've said yes. Never delete anything: put anything that looks like junk or a duplicate into a folder called "Check before deleting" so I can decide. When you're done, tell me in three lines what you did and how to put it back if I don't like it.`,
  },
  {
    id: "beginner-tiny-tool",
    tab: "Beginner",
    title: "Build me a tiny tool",
    when: "Do the account set-up prompt first, so Claude knows your job. It might build something brilliant, or something useless. Both teach you something. About 10 minutes.",
    body: `Using everything you already know about me (my personal preferences, my role, my clients and anything from our past chats), work out one small, repetitive task I do every week that a tiny tool could make faster or less annoying. If you don't know enough about me yet, ask me up to 3 quick questions first, one at a time. Then build that tool right here in the chat so I can use it straight away. Keep it simple, clean and friendly: one job, done well. I'm not technical, so after you build it, tell me in plain English: 1) which task you picked and why, 2) what you assumed about how I work, 3) how to use it in two lines, and 4) honestly, how useful you think it will be out of 10. If it misses the mark, I'll tell you what's wrong and we'll fix it together.`,
  },
  {
    id: "beginner-talk-dont-type",
    tab: "Beginner",
    title: "Talk, don't type: a 5-minute warm-up",
    when: "After you've installed Fluid Voice and set your hotkey. Speak every answer, don't type.",
    body: `Help me build the habit of talking to you instead of typing. I've just set up voice dictation, and from now on I'm going to speak my answers out loud, so they'll be rambly and that's fine. Run me through a 5-minute warm-up, one step at a time, and wait for me each time:
1. Ask me to describe, out loud, one annoying task from my week as if I were explaining it to a friend. Then show me what you can do with all that detail, and tell me what you'd have got if I'd typed one short line instead.
2. Ask me to talk you through something I need to write today (an email, a Slack message or a brief) and turn my ramble into a clean, short version. Don't invent facts, names, dates or numbers: leave a [gap] for anything missing.
3. Give me three everyday moments in my job where talking will save me the most time, and one simple rule to help me remember to use my hotkey instead of the keyboard.
Keep everything short, friendly and in plain English. I'm not technical.`,
  },
  {
    id: "interview-me",
    tab: "Everyday",
    title: "Interview me first",
    when: "Before any task that matters. Paste it, then talk your answers.",
    body: `Before you start, interview me one question at a time until you have everything you need to do this well. Ask about the goal, the audience, what good looks like and what to avoid. Then sum up the brief before you begin.`,
  },
  {
    id: "icc-brief",
    tab: "Everyday",
    title: "Brief it with ICC",
    when: "Instructions, Context, Constraints. Replace the brackets.",
    body: `Instructions: [the ask: what you want made, and what good looks like].
Context: [the background: who it's for, what's happened, what it needs to know].
Constraints: [the mandatories: length, tone, format, what to leave out].`,
  },
  {
    id: "questions-closer",
    tab: "Everyday",
    title: "End every voice note with this",
    when: "Session 2 habit. Talk your ask, then finish with this line.",
    body: `Ask me a series of pertinent questions to understand more about my context and constraints before you get started.`,
  },
  {
    id: "tmp-to-prompt",
    tab: "Everyday",
    title: "Turn a time-waster into a prompt",
    when: "Session 2 homework. Talk it, don't type it. Use your Time · Money · Pain answer.",
    body: `Here's a problem from my week: [talk for 3 or 4 minutes. What happens today, who's involved, which tools, how often, and why it's painful].

Don't fix it the way I would. Come back with two or three ways you could take this off my plate, including ones I wouldn't think of, and tell me which one you'd start with.

Ask me a series of pertinent questions to understand more about my context and constraints before you get started.`,
  },
  {
    id: "set-instructions",
    tab: "Everyday",
    title: "Set your personal instructions",
    when: "Session 2 homework. Talk the brackets out loud, then paste the result into Settings › Your Claude › Instructions.",
    body: `I'm setting up my personal instructions for Claude. Here's me:

Who I am: [your role, team and office, what you actually spend your week on, and how you think: creative, numbers or people]

How I want answers: [length, format and spelling. Answer first. One pick or options. Code blocks for anything I'll copy. Written for whoever's reading it]

What to push back on: [disagree with me, check the real-world cost, flag anything that risks time, money or a client, and give me a better option]

Honesty: [no made-up numbers, names or dates. Label estimates. Say when you're unsure. Check the AI policy before anything with client data]

Turn that into my personal instructions: a markdown file called instructions.md, under 200 words, talking to you in the second person, with a short heading for each part, in a code block so I can copy it.

Ask me a series of pertinent questions to understand more about my context and constraints before you get started.`,
  },
  {
    id: "expert-panel",
    tab: "Everyday",
    title: "Build your Expert Panel (skill)",
    when: "Session 3. Run once to build the skill, then save it. Set your own bar: 90, 95 or 100. Then before anything goes out: \"Run my Expert Panel on this\" or type /expertpanel.",
    body: `INSTRUCTIONS
Build me a reusable skill called "Expert Panel" that I can run on any piece of my work before it goes out.

1. Check my instructions first, and only ask me what they don't already cover. Interview me one question at a time: my role at Two Palms, the work I produce most often (client emails, decks, reports, briefs, captions, plans), who reads it, and what great looks like in my job.
2. Propose a panel of 4 or 5 experts who would make my work better: someone who knows my craft deeply, the person on the receiving end (the client or reader), a sceptic who hunts for holes and risks, and someone two levels more senior than me. For each, give the role, what they care about and what they'd catch. Let me swap or add people before you go on.
3. Add a Chair who doesn't review, only tallies.
4. Build the skill. When I run it on a piece of work:
- Each expert reviews it on their own and scores it out of 10.
- The Chair tallies everything into a confidence score out of 100: how sure the panel is that this is ready to go out.
- If the confidence score is under 95, stop, make the fixes and run the panel again from scratch. Repeat up to 3 rounds. If it still can't reach 90, tell me in one line what's blocking it.
- If I say "run it again", do a fresh pass from scratch.

CONTEXT
Use what you already know about me and Two Palms from my instructions and Drive. Check the work against the Two Palms AI policy and the client's rules.

CONSTRAINTS (how the panel reports back)
- Start with a one-line TL;DR: the confidence score, ready or not, and which round.
- Then a short bullet list: each expert's score with one line why, the top 3 changes ranked with the fix, and one idea to level it up.
- No long paragraphs. Give me the full breakdown only if I ask for it.
- Never invent facts, numbers or names.

When it's ready, give me the skill to save, and tell me exactly how to run it.

Ask me a series of pertinent questions to understand more about my context and constraints before you get started.`,
  },
  {
    id: "make-it-a-skill",
    tab: "Everyday",
    title: "Turn a chat that worked into a skill",
    when: "Session 3. At the end of any chat you'll want to repeat: timesheets, triage, reports, recaps.",
    body: `That worked. Turn what we just did into a skill I can reuse. Give it a short name, say when it should be used, write the steps it follows and what good output looks like, and include anything I had to correct along the way so it gets it right first time. Then give me the skill to save.

Ask me a series of pertinent questions to understand more about my context and constraints before you get started.`,
  },
  {
    id: "run-expert-panel",
    tab: "Everyday",
    title: "Run your Expert Panel",
    when: "Session 3. Skills never run by themselves: ask for it in the chat, or type / and pick it.",
    body: `Run my Expert Panel on this.`,
  },
  {
    id: "panel-full-breakdown",
    tab: "Everyday",
    title: "Get the panel's full breakdown",
    when: "Session 3. After a panel run, when the TL;DR isn't enough.",
    body: `Give me the full breakdown.`,
  },
  {
    id: "panel-run-again",
    tab: "Everyday",
    title: "Run the panel again",
    when: "Session 3. After your own edits, or when you want a second opinion. Every run is a fresh pass.",
    body: `Run my Expert Panel again, a completely fresh pass from scratch.`,
  },
  {
    id: "make-it-better",
    tab: "Everyday",
    title: "Don't take the first answer",
    when: "Session 3. Any chat, any output. Ask it to go again before you accept it.",
    body: `How can I make this better? More succinct, and easier to understand for the person who's going to receive it.`,
  },
  {
    id: "guest-panel",
    tab: "Everyday",
    title: "Add a famous name to the panel",
    when: "Session 3. Add someone whose thinking you admire, or Snoop Dogg, and see what comes back. Remove them any time.",
    body: `For this run, add [name, e.g. Snoop Dogg] to my Expert Panel as a guest. Give me their take in their own voice: one line on what they think, one thing they'd change and one idea to level it up. Then run my Expert Panel on this.`,
  },
  {
    id: "second-panel",
    tab: "Everyday",
    title: "Make a second panel for a different kind of work",
    when: "Session 3. One panel for creative, one for numbers, one for client decks. Give each a different name so you can call it.",
    body: `Make me a second Expert Panel skill called [name], just for [creative work / reports and numbers / client decks]. Use the same structure, scoring and confidence loop as my Expert Panel, but propose experts who fit this kind of work. Let me swap people before you build it, then give me the skill to save.

Ask me a series of pertinent questions to understand more about my context and constraints before you get started.`,
  },
  {
    id: "share-skill",
    tab: "Everyday",
    title: "Share a skill with a teammate",
    when: "Session 3. Skills are just text. Send the file and they save it in their own Claude.",
    body: `Give me my [skill name] skill as an MD file so I can share it with [teammate]. Add two lines at the top telling them what it does and how to run it.`,
  },
  {
    id: "rename-skill",
    tab: "Everyday",
    title: "Rename a skill",
    when: "Session 3. Call it anything, as long as you'll remember it.",
    body: `Rename my [skill name] skill to [new name], and tell me how to call it now.`,
  },
  {
    id: "skills-cleanup",
    tab: "Everyday",
    title: "Clean up your skills",
    when: "Session 3. Once you've got a handful. Skills can be upgraded, combined or deleted any time.",
    body: `Give me a list of all my skills. For each one, suggest one upgrade. Then tell me which ones I should combine, and which ones I should delete because I don't use them.`,
  },
  {
    id: "write-my-prompt",
    tab: "Everyday",
    title: "Get Claude to write the prompt",
    when: "Session 3, from the spotlight. Don't ask for the output straight away. Give it the problem and let it write the prompt, then fix the prompt.",
    body: `I want Claude to take over [the job, e.g. my timesheets]. Here's the problem: [what happens, which tools, why it's painful, what done looks like]. Write me the prompt to do it, and tell me anything you'd need from me to make it work.

Ask me a series of pertinent questions to understand more about my context and constraints before you get started.`,
  },
  {
    id: "wrap-to-md",
    tab: "Everyday",
    title: "Wrap a chat into an MD file",
    when: "Session 3. When the context ring is nearly full, or to hand your work to a teammate. Paste it into a new chat in the same project.",
    body: `Wrap up this chat into an MD file: what we did, decisions made, outputs and where they live, and what's next. Keep it short. I'll paste it into a new chat in this project or send it to a teammate.`,
  },
  {
    id: "whats-new",
    tab: "Everyday",
    title: "Ask Claude what's new",
    when: "Session 3. Claude is the best guide to its own new features. Ask once a week.",
    body: `What's new in Claude this week? Based on my history and the work I do, what can you do now that I didn't know about? Is there anything I ran last week that would be better with a new feature? Keep it to the top 3.`,
  },
  {
    id: "check-connectors",
    tab: "Everyday",
    title: "Check your connectors",
    when: "Session 4. Run it once after connecting. Makes sure every app is signed in as you, not a colleague.",
    body: `Check every connector I have switched on. For each one, tell me which account it's signed in to. Flag anything that isn't my own Two Palms account, and anything I should connect that I haven't.`,
  },
  {
    id: "ask-across",
    tab: "Everyday",
    title: "Ask across everything",
    when: "Session 4. One question, every source. Swap in your own client and question.",
    body: `What did [client] say about [topic], does the brand book allow it, and has anyone replied on Slack since? Give me the answer, where each part came from, and what I still need to check.`,
  },
  {
    id: "just-do-it",
    tab: "Everyday",
    title: "Just do it",
    when: "Session 4. When Claude hands you steps instead of doing them.",
    body: `You go ahead and do it. Come back to me if and when you need something, and bring me your questions at the very end.`,
  },
  {
    id: "say-who-you-are",
    tab: "Everyday",
    title: "Explain it my way",
    when: "Session 4. When the answer goes over your head.",
    body: `I'm non-technical, a creative and a visual learner. Explain that again simply, with an example from my work.`,
  },
  {
    id: "can-you-do-this",
    tab: "Everyday",
    title: "Can you do this for me?",
    when: "Session 4. Before you do anything by hand.",
    body: `Is this something you can do or automate for me? If yes, tell me what you need from me, then do it.`,
  },
  {
    id: "whiteboard-it",
    tab: "Everyday",
    title: "Put it on a whiteboard",
    when: "Session 4. For brainstorms, maps, mood boards and quick snapshots.",
    body: `Put this on a whiteboard. Use [client]'s brand style from the brand book in Drive. Keep it to a few words per box, and make everything editable.`,
  },
  {
    id: "update-skill",
    tab: "Everyday",
    title: "Update my skill",
    when: "Session 4. After you change how you do something.",
    body: `Update my [skill name] skill with what we just changed, and give me the new version as an MD file so I can send it to Jem for the hub.`,
  },
  {
    id: "slack-catch-up",
    tab: "Everyday",
    title: "Catch up on Slack",
    when: "Session 4. For a busy thread or channel.",
    body: `Summarise this Slack thread for me. What was decided, what's still open, and what do I need to reply to?`,
  },
  {
    id: "make-a-tool",
    tab: "Everyday",
    title: "Make a tool for your week",
    when: "Session 5. The make prompt. Fill the brackets from your Time · Money · Pain answer.",
    body: `INSTRUCTIONS: Don't build anything yet. Suggest 3 small tools you could build me right now that would save me time this week. Number them 1 to 3. CONTEXT: I'm [your role] at Two Palms, mainly on [clients]. Look at my Claude projects, my recent chats, and my Calendar for the last two weeks and next week, plus what you already know about me. Nothing else. CONSTRAINTS: One short paragraph each: what it does, the one question it answers at a glance, why you picked it for me, and what it would pull from. Plain English.`,
  },
  {
    id: "what-tool",
    tab: "Everyday",
    title: "What tool would help me?",
    when: "Session 5. When you don't know what to make.",
    body: `Based on what you know about my job and my week, what's one small tool you could make me right now that would save me time? Give me three ideas, then build the one I pick.`,
  },
  {
    id: "one-question",
    tab: "Everyday",
    title: "Make it answer one question",
    when: "Session 5. When your tool or dashboard has too much in it.",
    body: `This has too much in it. The one thing I need to know every time I open it is [your question]. Put that at the top, big, as a traffic light (green, orange, red), and move everything else one click away.`,
  },
  {
    id: "make-it-lean",
    tab: "Everyday",
    title: "Make it lean",
    when: "Session 5. Hitting your usage limit? Run this on any skill or scheduled task.",
    body: `Rebuild this so it uses as little of my usage as possible but gets exactly the same result. Tell me what you changed.`,
  },
  {
    id: "tool-to-deck",
    tab: "Everyday",
    title: "Turn it into a deck",
    when: "Session 5. When someone else needs to see what your tool shows.",
    body: `Turn this into a 5-slide deck in the Two Palms template. One message per slide. Pull the numbers from the tool, and list your sources on the last slide.`,
  },
  {
    id: "brief-an-image",
    tab: "Everyday",
    title: "Brief an image (before you make it)",
    when: "Session 5. Images cost money: get it right in words first.",
    body: `Help me write an image prompt for [frame, e.g. storyboard frame 2: the product on a café table at golden hour]. It's for [pitch / internal concept] for [client], whose AI level is [No AI / Assist / Create]. Ask me what you need. Don't make the image yet.`,
  },
  {
    id: "storyboard-frames",
    tab: "Everyday",
    title: "Storyboard frames for a pitch",
    when: "Session 5. For selling a concept before anyone books a shoot.",
    body: `Turn this concept into a storyboard of [3 to 6] frames: [paste the idea]. First give me the frame list in words (shot, action, on-screen text) and I'll approve it. Then make one draft image per frame with Twopalms Images, same style across all of them. Real products shown exactly as customers get them, no real people's faces.`,
  },
  {
    id: "fix-an-image",
    tab: "Everyday",
    title: "Fix an image in words",
    when: "Session 5. Instead of rerolling.",
    body: `Keep everything in this image exactly the same, except [one change]. Don't start a new image from scratch.`,
  },
  {
    id: "shared-sheet",
    tab: "Everyday",
    title: "Make a shared sheet",
    when: "Session 5. Claude Sheets: trackers your team edits with Claude.",
    body: `Make me a shared sheet to track [thing] this month: one row per [item], a status dropdown, and a summary at the top that says how many are still missing.`,
  },
  {
    id: "make-it-functional",
    tab: "Everyday",
    title: "Make it functional",
    when: "Session 5. When your tool shows things but doesn't do anything yet.",
    body: `This looks good. Now make it functional in the way I actually work: don't just show me things, do something for me. Suggest three actions it could take (send a Slack message, update a sheet, flag what's late), then build the best one.`,
  },
  {
    id: "screenshot-paste",
    tab: "Everyday",
    title: "Read this screenshot",
    when: "Session 5. Faster than copy-paste for Slack threads, docs and transcripts.",
    body: `Here's a screenshot of [a Slack thread / a doc / a transcript]. Read it and tell me [what was decided / what I need to reply to / the three actions].`,
  },
  {
    id: "scheduled-task",
    tab: "Everyday",
    title: "Set up a scheduled task",
    when: "Session 6. Sidebar: Scheduled, New task, Create with Claude. Paste this, fill the brackets.",
    body: `Set up a scheduled task for me. Every [Monday] at [8am], check my Gmail, Calendar and Slack for [client 1, client 2, client 3], plus any news about them on the web. Give me one short summary: what changed since last week, what's due this week, and the one thing I should raise in WIP. Only look at those clients. Never send or reply to anything.`,
  },
  {
    id: "multiply",
    tab: "Everyday",
    title: "Do it for all of them",
    when: "Session 6. Once one version is perfect, point it at the whole list.",
    body: `That's perfect. Now do exactly the same for every client on this list, same format, one each: [paste your list]`,
  },
  {
    id: "ask-history",
    tab: "Everyday",
    title: "Ask your own history",
    when: "Session 6. Needs Search and reference chats turned on in Settings.",
    body: `Search my past chats. What did I decide about [client or topic], and when? Give me the decision, the date and a link to the chat.`,
  },
  {
    id: "pre-mortem",
    tab: "Everyday",
    title: "Pre-mortem a client or pitch",
    when: "Session 6. Before any meeting that matters. Needs web search on.",
    body: `Run a pre-mortem on [client, pitch or project]. It's three months from now and it's gone wrong. First, search the web for what's happened at [company] in the last 90 days: leadership hires and exits, restructures, agency changes, results, launches, press. Then check my Slack, Gmail and Drive for [client] only. Give me the five most likely reasons it went wrong, most likely first. Put a link and a date on every fact, and keep what you found separate from what you're guessing. End with: who signs this off right now, and three questions I should ask in my next meeting.`,
  },
  {
    id: "internet-believes",
    tab: "Everyday",
    title: "What does the internet believe?",
    when: "Session 6. Add after the pre-mortem.",
    body: `Now search like their customers would. What does the internet believe about them right now?`,
  },
  {
    id: "three-times",
    tab: "Everyday",
    title: "What have I asked three times?",
    when: "Session 6. The Rule of Three: find your next skill or scheduled task.",
    body: `Search my past chats from the last month. What have I asked you to do three or more times? List the top five. For each, tell me: skill, scheduled task, or neither, and why.`,
  },
  {
    id: "project-log-rule",
    tab: "Everyday",
    title: "The Project Log rule (for project instructions)",
    when: "Session 3. The project owner pastes this into the project's instructions, once.",
    body: `At the end of any substantial chat in this project, offer a Project Log entry in this format: Date | Author | What we did | Decisions made | Outputs and where they live | Open questions. Keep it under 100 words so it can be pasted straight into the Project Log file.`,
  },
  {
    id: "project-log-entry",
    tab: "Everyday",
    title: "Write a Project Log entry",
    when: "Session 3. End of a useful chat inside a shared project. Paste the result into the Project Log.",
    body: `Write a Project Log entry for this chat in the standard format, under 100 words.`,
  },
  {
    id: "voice-guide",
    tab: "Everyday",
    title: "Teach Claude how you write",
    when: "Session 2 homework. Keep the result; Session 3 puts it to work.",
    body: `Interview me one question at a time about how I write and talk at work: my tone, words and phrases I use, words I never use, how long my messages usually are, and how I open and sign off. Ask me to paste three real messages I've sent (Slack, email, a caption). Then write a short voice guide called voice.md that I can reuse, with five do's, five don'ts and one example in my voice.`,
  },
  {
    id: "describe-the-problem",
    tab: "Everyday",
    title: "Describe the problem, not the solution",
    when: "Any task. Replace the brackets and talk it through.",
    body: `Here's a problem I have: [describe what happens today, in your own words, including why it's annoying]. The outcome I want: [what done looks like]. Figure out the best way to get there. Don't ask me how to do it. Ask me only if you hit something you can't get past. Then do it.`,
  },
  {
    id: "two-levels-up",
    tab: "Everyday",
    title: "Ask two levels above",
    when: "When the first answer is fine but small.",
    body: `Good. Now answer the same question as if you were two levels more senior than the person who asked it. What would they want to know, decide or avoid that I haven't asked about?`,
  },
  {
    id: "plan-first",
    tab: "Everyday",
    title: "Plan before you build",
    when: "Anything with more than three steps.",
    body: `Before you do anything, give me a plan: the steps, what you'll need from me, and where it could go wrong. Keep it under ten lines. Wait for my OK.`,
  },
  {
    id: "move-chat-1",
    tab: "Moving work",
    title: "1 · Hand over a chat worth keeping",
    when: "Paste into the ChatGPT or old Claude chat you want to bring across.",
    body: `I'm moving this work to another AI assistant. Write a handover brief of this whole conversation, in markdown, that someone with no context could pick up from. Include:
- The goal
- Decisions made, and anything we ruled out and why
- Where it's at now
- Any files, links or templates we used
- Open questions
- The very next step
Leave out small talk and anything that doesn't affect the work. Leave out passwords, bank details and personal information.`,
  },
  {
    id: "move-chat-2",
    tab: "Moving work",
    title: "2 · Pick it up in your Two Palms Claude",
    when: "New chat, inside the right client project.",
    body: `Here's a handover brief from work I started in another AI assistant. Read it, then tell me in 5 bullets what you understand. Check it against what's in this project and Drive, ask me anything that's missing, then let's carry on from the next step.

[paste the brief here]`,
  },
  {
    id: "move-chat-3",
    tab: "Moving work",
    title: "3 · What a personal account knows about your work",
    when: "Personal accounts only. Never the shared logins.",
    body: `I'm moving my work to a new company AI account. From your memory and our past chats, write me a short markdown summary of what you know about my work, so I can give it to my new assistant. Include:
- My role and what I actually do day to day
- The clients and projects I've worked on with you, one line each
- How I like answers given to me
- Any templates, processes or prompts we built that I reuse
- Anything unfinished worth picking up
Work stuff only. Leave out anything personal, health or money related, passwords, bank details, and anything a client asked to keep confidential. Keep it under one page.`,
  },
  {
    id: "policy-check",
    tab: "Everyday",
    title: "Check it against the policy",
    when: "Not sure if something's allowed.",
    body: `Before we go on: check what I'm about to do against the Two Palms AI policy. Tell me in two lines if it's green, amber or red, and what to change if it isn't green.`,
  },
];

// ─── Kit: the model board ───────────────────────────────────────────────────────
export interface ModelRow {
  job: string;
  pick: string;
  effort: string;
  note: string;
}

export const CLAUDE_BOARD: ModelRow[] = [
  { job: "Quick questions, rewrites, summaries", pick: "Claude Haiku 5.5", effort: "Low", note: "Fast. Fine for anything you'd check anyway." },
  { job: "Everyday work: drafts, reports, research, planning", pick: "Claude Sonnet 5.5", effort: "Medium", note: "The default. Most of the week lives here." },
  { job: "Hard problems, long documents, building tools", pick: "Claude Opus 5.5", effort: "High", note: "Slower, uses more of your allowance. Worth it when it matters." },
  { job: "Anything with more than three steps", pick: "Any, in planning mode first", effort: "Plan, then build", note: "Ask for the plan. Approve it. Then let it build." },
];

export const CREATIVE_BOARD: { lane: string; test: string; production: string; upscale: string; status: string }[] = [
  { lane: "Storyboards", test: "Claude + image model", production: "Locked house style (illustrated)", upscale: "n/a", status: "Being set up" },
  { lane: "Concepting and mood", test: "Claude + image model", production: "Flora canvas", upscale: "n/a", status: "From the Creative Programme" },
  { lane: "Images", test: "GPT Image via Claude", production: "Flora (model per job)", upscale: "Flora upscalers", status: "From the Creative Programme" },
  { lane: "Video", test: "MiniMax (keyframes first)", production: "MiniMax H3 Max in Flora, keyframe-anchored", upscale: "Topaz / Flora", status: "Creative director only for now" },
];

export const TOOL_REGISTER: { tool: string; status: "Approved" | "Testing" | "Not approved"; note: string }[] = [
  { tool: "Claude (Two Palms Team account)", status: "Approved", note: "Where all AI work happens." },
  { tool: "Granola (Two Palms account)", status: "Approved", note: "Meeting notes. Tell everyone in the meeting." },
  { tool: "AI inside Google Workspace, Canva, Adobe, Sprout", status: "Approved", note: "On Two Palms accounts." },
  { tool: "GPT Image (via a Two Palms connector)", status: "Testing", note: "Coming once the connector is built. Not for client material yet." },
  { tool: "Flora, MiniMax, Kling, Seedance", status: "Testing", note: "Creative Programme tools. Creative director use only until registered." },
  { tool: "Personal ChatGPT, Gemini or Claude accounts", status: "Not approved", note: "Shared ChatGPT logins switch off Fri 6 Nov." },
  { tool: "Higgsfield and other personal image tools", status: "Not approved", note: "Ask before client use." },
];

export const MENTAL_MODELS = [
  { t: "10 / 80 / 10", d: "Human brief, AI execution, human QA. The value lives in the two tens. Clients only ever see the middle." },
  { t: "Describe the problem, not the solution", d: "Tell it what's wrong and what done looks like. Let it find the route. If you describe your own fix, you get your own fix." },
  { t: "Speak, don't type", d: "Voice carries five times the context. Ums and tangents are fine. It works them out." },
  { t: "The three questions", d: "Most time-consuming. Most costly. Most annoying. Work through them in that order until the boring part of the job is gone." },
  { t: "Two levels up", d: "Take the answer and ask for it again as if someone two levels more senior had asked. Different question, better answer." },
  { t: "Plan, then build", d: "Anything with more than three steps: ask for the plan first. Approve it. Then let it run." },
  { t: "Figure it out", d: "\"Don't come back until it's done or you hit something you can't get past.\" Then go and do something else." },
  { t: "Same budget, ten times the content", d: "AI doesn't make the shoot cheaper. It makes the shoot go further. Faster and more means charge more, not less." },
  { t: "Don't tell them how the watch is made", d: "Show the work. Sell the way of working second." },
];

export const GLOSSARY: { term: string; d: string }[] = [
  { term: "Chat", d: "A single conversation. Start a new one whenever you like. Claude can look back at old ones." },
  { term: "Project", d: "A folder of chats with shared files and instructions. One per client. The thing that matters more than any chat." },
  { term: "Personal preferences", d: "A note Claude reads before every chat: who you are, how you like answers. Set once in Settings > Your Claude > Instructions." },
  { term: "Skill", d: "A set of instructions Claude loads when a task calls for it. The AI policy is one. Shared across the whole team." },
  { term: "Connector", d: "A link from Claude to a tool you already use: Drive, Gmail, Calendar, Slack, Granola. Claude only sees what you can see." },
  { term: "Model", d: "The brain behind the chat. Haiku is fast, Sonnet is the default, Opus is the heavy one. See the model board." },
  { term: "Planning mode", d: "Ask Claude to think and plan before it builds. Use it for anything with more than three steps." },
  { term: "Context", d: "Everything Claude can see right now: your message, the project files, the chat so far. More context, better answer. Too much, slower." },
  { term: "Token", d: "A piece of a word. How usage is measured. You don't need to count them; just know long chats and big files use more." },
  { term: "Prompt", d: "What you say to it. The prompt library is a set of good ones to steal." },
  { term: "Hallucination", d: "When AI makes something up and sounds sure. Why rule three exists." },
  { term: "Agent", d: "Claude running on its own for a while: reading, deciding, doing steps. It can draft and remind. A person sends." },
  { term: "Claude Code", d: "Claude that works inside files and software rather than a chat window. For building tools. Not needed for Foundations." },
  { term: "MCP", d: "The plumbing standard connectors are built on. You'll hear it. You don't need to touch it." },
  { term: "API", d: "A way for one piece of software to talk to another. An API key is the password for that. Keys live with the Operations Manager, never in a chat." },
];

export const SETUP_STEPS = [
  { n: "01", t: "Accept the invite", d: "It lands in your Two Palms inbox on Fri 30 Oct. Nothing to do before then. Accept it on your Two Palms email.", who: "You", mins: "2" },
  { n: "02", t: "Run the onboarding prompt", d: "Open a new chat, paste the prompt shown on this page (it is also the first one in the library), and answer its questions one at a time.", who: "You", mins: "10" },
  { n: "03", t: "Paste your preferences", d: "Take the preferences block it gives you. Click your initials (bottom left) > Settings > Your Claude, and paste it into Instructions.", who: "You", mins: "2" },
  { n: "04", t: "Join your client projects", d: "Each client has one shared project, set up by that client's account lead. If that is you, set it up and share it with the team ('Can edit' for anyone who adds files). If not, ask them to add you.", who: "You + account lead", mins: "5" },
  { n: "05", t: "Sign in to your connectors", d: "Go to Customize > Connectors and click Connect for Drive, Gmail, Calendar, Slack and Granola, signing in with your Two Palms account. If you see Request instead of Connect, say so in #tpm_ai_training. In a chat, switch them on under + > Connectors. Claude only sees what you can see.", who: "You", mins: "5" },
  { n: "06", t: "Talk, don't type", d: "Install Fluid Voice (free, fluidvoice.com, needs macOS 15 or later) and set a hotkey. Or use the Mac's own: System Settings > Keyboard > Dictation, then the microphone key. Say your next prompt out loud.", who: "You", mins: "3" },
  { n: "07", t: "Do one real thing", d: "Pick the starter task the onboarding prompt gave you. Ten minutes. See something useful today.", who: "You", mins: "10" },
  { n: "08", t: "Finish anything on the shared ChatGPT", d: "Shared logins switch off Fri 6 Nov. Anything worth keeping: use the Moving work prompts.", who: "You", mins: "varies" },
];

// ─── Backstage ──────────────────────────────────────────────────────────────────
export interface CheckItem {
  id: string;
  group: string;
  t: string;
  d?: string;
  owner: string;
  due?: string;
}

export const MICKY_CHECKLIST: CheckItem[] = [
  { id: "owner", group: "Claude Team", t: "Make Jem an Owner (Micky stays Primary Owner)", owner: "Micky", due: "Before invites" },
  { id: "policy-switches", group: "Claude Team", t: "Organization settings > Policy: turn on cloud code execution and file creation, Skills, and chat search", owner: "Micky", due: "Before invites" },
  { id: "connectors", group: "Claude Team", t: "Connectors for everyone: Google Drive, Gmail, Calendar, Slack, Granola", d: "Owner adds each one under Organisation settings > Connectors, or staff only see Request. Slack also needs the Claude app approved in the Slack workspace. Check the Google Workspace admin console allows Claude, or the Google ones won't sign in. Productive: park if not in the directory.", owner: "Jem + Micky", due: "Before invites" },
  { id: "policy-skill", group: "Claude Team", t: "Upload the AI policy skill (Plugins and skills > Upload)", owner: "Jem", due: "Before invites" },
  { id: "privacy", group: "Claude Team", t: "Walk through data and privacy settings together (export, retention, memory)", d: "Micky needs this for the policy's monitoring line.", owner: "Jem + Micky", due: "Before invites" },
  { id: "projects", group: "Claude Team", t: "One shared project per client, set up by the account lead, key Drive docs added", owner: "Account leads", due: "Week 1" },
  { id: "migrations", group: "Claude Team", t: "Power-user migrations: Sam and Ed bring their accounts in on their Two Palms email", d: "Skills don't move: download them first. Ed has two accounts on one email: check which holds the work.", owner: "Sam, Ed", due: "Week 1" },
  { id: "invites", group: "Claude Team", t: "Send the invites with the channel post", owner: "Micky", due: "Fri 30 Oct" },
  { id: "channel", group: "Slack", t: "Create the AI training channel; Jem's first post pinned", owner: "Micky", due: "Fri 30 Oct" },
  { id: "hub-password", group: "Slack", t: "Post the hub link and team password in the pinned post", owner: "Micky", due: "Fri 30 Oct" },
  { id: "openai", group: "Image generation", t: "OpenAI account, billing, monthly cap, one key in the password manager", d: "Don't paste the key anywhere yet. Paused: Jem builds a secure connector first (a small server that holds the key, so it never sits in anyone's chat).", owner: "Micky", due: "Week 1" },
  { id: "usage-cap", group: "Usage", t: "Agree a monthly hard cap on extra usage with Ed", d: "Micky works out the framing with her own Claude first: what we spend, what it saves, when to flag it.", owner: "Micky + Ed", due: "Nov" },
  { id: "default-model", group: "Usage", t: "Default model down from Opus 5.5 to Sonnet 5.5", d: "Team told on 10 Nov to use Sonnet 5.5, Medium. Change the org default too if Claude Team allows it.", owner: "Jem + Micky", due: "Tue 10 Nov" },
  { id: "drive-trash", group: "Usage", t: "Google Drive: set the delete (trash file) tool to Ask in Claude's connector settings", d: "So a Claude mistake always needs a human click. Deleted files sit in the bin 30 days, and admins can recover for 25 days after that.", owner: "Micky", due: "December" },
  { id: "chatgpt-off", group: "Switch-off", t: "Shared ChatGPT logins (Two Palms, Only Sports): switch-off date announced, passwords changed on the day", owner: "Micky", due: "Fri 6 Nov" },
  { id: "policy-drive", group: "Policy", t: "File the AI policy (signed off 10 Nov) and tool register in an AI folder inside the company policies folder in Drive", d: "One editable doc as the single source of truth. Anyone connected can find it through Claude.", owner: "Micky", due: "Week 1" },
  { id: "lawyers", group: "Policy", t: "Meeting with the Two Palms lawyers on AI in contracts", d: "New clients: AI disclosure and alignment with their AI policy at contract stage. Existing clients: amendments. Run it alongside the employment and contractor contract review. Jem preps the questions and context; Micky sets it up.", owner: "Micky + Jem", due: "Nov" },
  { id: "client-levels", group: "Policy", t: "Account leads set each client's AI level from the contract (Bank First and Prime Video first)", d: "Waits on the lawyers meeting: there is no template for this yet.", owner: "Account leads", due: "After lawyers" },
  { id: "munich", group: "Policy", t: "GDPR line for Munich, checked with Sam", d: "Parked: Jem is working it through with Sam. Nothing for Micky yet.", owner: "Jem + Sam", due: "Parked" },
  { id: "monitoring", group: "Policy", t: "Check workplace monitoring notice timing with the lawyer", d: "Not needed: admins can't see what people do inside their Claude. Tick it off.", owner: "Micky", due: "Nov" },
];

export const LEADERSHIP_CHECKLIST: CheckItem[] = [
  { id: "calendar", group: "Programme", t: "Confirm sessions 2 to 8 in the calendar (Tuesdays from 10 Nov, 5:30pm Sydney)", owner: "Ed + Allyssa", due: "This week" },
  { id: "meet-link", group: "Programme", t: "One recurring Meet link for every session, created from a Two Palms calendar so recordings land in Two Palms Drive", owner: "Allyssa", due: "Before 2 Nov" },
  { id: "session-day", group: "Programme", t: "Decide: keep Tuesdays or move sessions to Wednesdays (in the office)", owner: "Jem + Micky", due: "Wed 11 Nov" },
  { id: "roster", group: "Programme", t: "Roster: who's in, by entity", owner: "Micky", due: "Before 2 Nov" },
  { id: "big5", group: "Big 5", t: "Decide: Big 5 run as separate owner projects outside Foundations", owner: "Ed", due: "This week" },
  { id: "flora", group: "Creative", t: "Flora seats for the Creative Programme", owner: "Jem + Ed", due: "Nov" },
  { id: "storyboard", group: "Creative", t: "Approve Storyboard Studio for account managers and strategists", owner: "Ed + Ekala", due: "Before Bank First week of 2 Nov" },
];
