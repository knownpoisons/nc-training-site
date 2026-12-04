// The Big 5: the five operations jobs, as leadership reads them in Backstage.
// This file is the source of truth for everything except ticks. After each Big 5 call, Claude
// updates this file (stage, now, next, to-dos, a new note, any new doc) and pushes; the page
// shows it on the next deploy. Ticks live in the database (tp_big5_todos), keyed by to-do id,
// so keep ids stable once published. Dates are only written when they are confirmed.
import { REPORTING_INTAKE, REPORTING_PLAN, REPORTING_TRANSCRIPT, SCOPING_OPTIONS, SCOPING_TRANSCRIPT, TIMESHEETS_BRIEF } from "./big5-docs";

/** When the quickfire summary was last checked. */
export const B5_UPDATED = "Thu 3 Dec";

export const B5_STAGES = ["Intake", "Plan", "Build", "Test", "Live"] as const;
/** -1 = not started; 0..4 = the stage it is working through now. */
export type B5Stage = -1 | 0 | 1 | 2 | 3 | 4;

export interface B5Todo { id: string; stage: number; task: string; who: string; when: string; done?: boolean }
export interface B5Note {
  date: string; title: string; who: string;
  heard?: string[]; decided?: string[]; open?: string[];
  actions?: { task: string; who: string; when: string }[];
}
export interface B5Doc { id: string; title: string; date: string; line: string; body: string }
export interface B5Job {
  id: string; n: number; name: string; short: string;
  owner: string; with: string; tools: string; done_looks_like: string;
  /** One short paragraph: what this job actually is, for someone landing on the page cold. */
  tldr: string;
  /** One or two sentences for the orange 'where we are' box. */
  quick: string;
  stage: B5Stage; now: string;
  next: { what: string; who: string; when: string };
  todos: B5Todo[]; notes: B5Note[]; docs: B5Doc[];
}

const KICKOFF: B5Note = {
  date: "Wed 21 Oct", title: "Kickoff", who: "Ed, Micky, Allyssa, Fergus, Sam, Jem",
  heard: ["Big 5 confirmed, no sixth job.", "Owners named for each job (below each card)."],
  decided: ["Jem runs a 30 to 45 minute intake per job with its owners."],
};

const PROGRESS_CHECK: B5Note = {
  date: "Mon 30 Nov", title: "Slack update", who: "Ed, Micky, Fergus",
  heard: ["Ed asked for an update on the Big 5: from where he sits it looks at a standstill."],
  decided: ["Ed wants each team on each job to share a deadline and the milestones to get there."],
  open: ["Micky offered to put an initiatives meeting in before Wednesday's leadership meeting (Wed 2 Dec) to run through progress on each job and lock in deadlines. Not booked yet."],
  actions: [
    { task: "Book an initiatives meeting with everyone on the Big 5, before Wednesday leadership", who: "Micky", when: "proposed Wed 2 Dec, to confirm" },
    { task: "Bring a deadline and milestones for each job to that meeting", who: "Each job's owners, Jem", when: "to confirm" },
  ],
};

const DEADLINES_REPLY: B5Note = {
  date: "Mon 30 Nov", title: "Slack update (later)", who: "Jem, Ed",
  heard: [
    "Jem replied to Ed in the Scoping thread with where each job stands. Scoping: quote format agreed, Barry is the base, rate card pulled into one place. Timesheets: plan agreed with Micky, Productive review booked Tue 8 Dec. Reporting: Turo pilot aiming for 18 Dec, waiting on Stef's Sprout export and Fergus's PR reports. Finance and tasks: not started, intakes being rebooked with Sam.",
    "Ed said he hadn't known about the pricing recording he and Sam owe.",
  ],
  decided: [
    "Ed will book the pricing recording with Sam and Jem.",
    "Jem will set a deadline and milestones for each of the five on Fri 4 Dec, assuming owners make progress this week.",
  ],
  open: [
    "Ed wants a completion date for each job shown in the hub, and asked who keeps the initiatives moving: Micky, Jem or someone else.",
    "Jem suggested skipping the Big 5 run-through at Wednesday's leadership meeting and offered Micky a 1:1 walkthrough instead. No reply from Micky yet.",
  ],
  actions: [
    { task: "Book the 20 to 30 minute pricing recording", who: "Ed (with Sam, Jem)", when: "to confirm" },
    { task: "Set a deadline and milestones for each Big 5 job", who: "Jem", when: "Fri 4 Dec" },
    { task: "Book the task management intake (Jem has sent Sam a booking link)", who: "Sam", when: "to confirm" },
  ],
};

const WEEKLY_UPDATE: B5Note = {
  date: "Tue 1 Dec", title: "Slack update", who: "Ed, Micky",
  heard: [
    "Ed will read Jem's update in the Scoping thread and flag any concerns.",
    "Micky has sent an invite for Initiatives Connect on Wed 2 Dec, 9 to 9:30am Bangkok (1pm Sydney). The invite doesn't say whether it covers the Big 5.",
  ],
  decided: [
    "Ed wants a weekly automated progress update on the Big 5 sent around, rather than adding work to people's plates. He suggested it could sit with the Monday WIP focus.",
  ],
  open: ["What the weekly update looks like, who receives it and which day it goes out."],
  actions: [
    { task: "Set up a weekly automated Big 5 progress update (Ed suggests Mondays, with WIP)", who: "Jem", when: "to confirm" },
  ],
};

const LEADERSHIP_PREREAD: B5Note = {
  date: "Tue 1 Dec", title: "Slack update (later)", who: "Jem",
  heard: [
    "Jem sent Ed and Micky a note ahead of Wednesday's leadership call (Wed 2 Dec), so the call can stay short.",
    "Timesheets: Lucy's skill still needs packaging (waiting on her). Timesheets stay in Productive, so nothing else changes before the January decision.",
    "Sam is out until 9 Dec.",
  ],
  decided: [
    "Timesheets: the skill is not rolled out to everyone at tomorrow's training. It gets tested with a couple of people for at least a week, with their feedback, before it goes company-wide.",
    "Weekly update: yes to automated. Jem will set up a Monday Slack post that pulls each Big 5 card from the hub (what moved, what's next, who it's waiting on), so nobody has to write anything.",
    "Jem will post dates for all five jobs on Friday.",
    "The Budgets and Tasks intakes land after Sam is back.",
  ],
  open: ["Whether one or two of the leadership group will be the timesheet testers. Jem asked; no reply yet."],
  actions: [
    { task: "Test the timesheet skill for at least a week and give feedback", who: "1 or 2 of the leadership group (to confirm)", when: "to confirm" },
    { task: "Set up the Monday Big 5 post in Slack, pulled from the hub cards", who: "Jem", when: "to confirm" },
    { task: "Post deadlines for all five jobs", who: "Jem", when: "Fri 4 Dec" },
  ],
};

const FERGUS_PR: B5Note = {
  date: "Mon 30 Nov", title: "Slack update", who: "Fergus, Jem",
  heard: [
    "Fergus shared his PR report spreadsheets with Jem, plus links to two of his live client portals (Fat Taco, and Zambrero Side A / Side B).",
    "Fergus's level-up ideas: read social posts live so the numbers update themselves; prefill earned coverage from Google searches and check once a week for new clips; plug into a media monitoring service (Isentia, Meltwater or Streem) if Two Palms ever takes one on; let the client download the report as a PDF. All of them are about automating further.",
    "He also sent his Claude's five ideas for the Zambrero portal: a business-results section using Zambrero's own numbers; a check of how much coverage carried the key messages (including the conditions that must sit next to the word free); a reach timeline; a creator leaderboard and content wall; and turning the portal into a repeatable product with a results hub and a one-click case study export.",
  ],
  decided: ["Jem: that covers the PR side for the pilot."],
  open: [
    "The portal passwords came over in a Slack message. They belong in NordPass with the other logins.",
    "The product-style ideas (the results hub, the case study export) sit with the earlier note to Ed: client-facing product, outside the signed scope unless he places it.",
  ],
};

const CONNECT_DEC2: B5Note = {
  date: "Wed 2 Dec", title: "Initiatives Connect", who: "Fergus, Ed, Micky, Nicky, Jem",
  heard: [
    "Jem walked through the Big 5 on the hub. Fergus and Ed said they hadn't been checking it, and Ed felt the to-do count undersold progress: he reckons the jobs are further along than the ticks show.",
    "Ed and Fergus asked who drives each job, since people's day jobs keep pushing it off their radar. Fergus noted more has moved in the last six weeks than the previous six months.",
    "Big 5 or initiatives: project management is not a sixth job. The fifth job is task management and client hygiene. The Big 5 are AI-led; project management is the bigger outcome they feed (timesheets, scoping and tasks all play into it). Ed floated rotating a new initiative in as each job finishes.",
    "Scoping: Ed said Barry should simply live as a skill.",
  ],
  decided: [
    "Jem runs point on the Big 5 and follows people up, rather than leaving it to each owner.",
    "Each Monday, everyone gets a Slack listing their Big 5 tasks for the week, so nobody has to go into the hub to find them.",
    "Timesheets are the priority job for the next two weeks.",
    "Until a job reaches its build stage, inputs go to Jem in that job's Slack channel and he files them.",
  ],
  actions: [
    { task: "Set deadlines for all five jobs and add a red, amber or green status per job to the hub", who: "Jem", when: "by end of this week" },
    { task: "Send each person their Big 5 tasks in Slack at the start of each week", who: "Jem", when: "from Mon 7 Dec" },
  ],
};

const DATES_DEC2: B5Note = {
  date: "Wed 2 Dec", title: "Slack update (later)", who: "Jem, Ed",
  heard: ["After the call Jem sent Ed the dates for all five jobs. No reply from Ed yet."],
  decided: [
    "Timesheets (priority for the next two weeks): first test on Friday's timesheets, second round mid next week, live Mon 14 Dec if both rounds come back clean, then installed together with a walkthrough at the next training session.",
    "Reporting: Turo pilot signed off Fri 18 Dec; Netflix and talent in January.",
    "Scoping: one rate card and the Xero quote locked by Fri 18 Dec; Barry live by end of January, as an org skill in Claude Team built on the approved quote formats. What replaces Productive still waits on timesheets.",
    "Budgets and recon: intake with Sam by Fri 18 Dec; live by end of March.",
    "Tasks and hygiene: Munich intake by Fri 18 Dec; Australia with the new Group Account Director in January; live by end of March.",
    "From Mon 7 Dec everyone gets their Big 5 tasks in Slack, and each job shows red, amber or green on the hub.",
  ],
};

const MINUTES_DEC3: B5Note = {
  date: "Thu 3 Dec", title: "Slack update (Connect minutes)", who: "Fergus",
  heard: ["Fergus posted the minutes and actions from Wednesday's Initiatives Connect in the initiatives channel."],
  decided: [
    "Timesheets stay the priority for the next two weeks. The minutes put the final trial in the week of Mon 14 Dec and rollout the week after, with a 15-minute minimum entry.",
    "Workplace surveillance policy: Ed gets a lawyer to review Fergus's draft against the Act; all staff sign it when timesheet automation goes live.",
    "Budgets and recon: rebook the intake with Sam, Ed and Allyssa. Tasks and hygiene: Munich intake with Sam and Will first, then Australia.",
  ],
  open: ["The minutes' timesheet dates (final trial w/c 14 Dec, rollout the week after) are a week later than the dates Jem sent Ed (live Mon 14 Dec if both test rounds are clean). Which one stands is to confirm."],
  actions: [
    { task: "Add deadlines for all five jobs and a red, amber or green progress bar to the hub", who: "Jem", when: "by end of this week" },
    { task: "Send owners their Big 5 tasks in Slack each Monday, and chase anything that slips", who: "Jem", when: "each Monday" },
    { task: "Have a lawyer review the workplace surveillance policy", who: "Ed", when: "before rollout" },
  ],
};

export const BIG5: B5Job[] = [
  {
    id: "scoping", n: 1, name: "Scoping to flighting", short: "Scoping",
    owner: "Ed and Allyssa (AU), Sam (EU)", with: "Will (EU check)",
    tools: "Barry the Budget Builder in Claude, the master scoping sheet, rate cards, Xero. Productive until March.",
    done_looks_like: "Everyone who scopes uses Barry in Claude, from one live rate card. Every quote goes out as the branded Xero quote, with a Munich version to work out. A senior does the final check.",
    tldr: "Two Palms sends out quotes in about ten different shapes, and the numbers behind them live in a master spreadsheet with at least one formula error. This job picks one quote template and builds a Claude Skill that drafts a scope from a brief, asks a junior the questions they would otherwise miss, and knows which numbers need a senior sign-off. Done means a scope that looks the same whoever wrote it.",
    quick: "Planning. Barry will live as an org skill in Claude Team, built on the approved quote formats. Next: one rate card and the Xero quote locked by Fri 18 Dec, Barry live by end of January. What replaces Productive waits on timesheets.",
    stage: 1,
    now: "Intake done. Barry is the base and Xero is the quote. Where Barry lives is settled (Wed 2 Dec): an org skill in Claude Team, on the approved quote formats. Dates: one rate card and the Xero quote locked by Fri 18 Dec, Barry live by end of January. What replaces Productive still waits on timesheets. Munich runs on Qonto and DATEV, not Xero, so the quote and finance side needs a Munich version too.",
    next: { what: "Lock one rate card and the Xero quote", who: "Ed, Sam, Jem", when: "by Fri 18 Dec" },
    todos: [
      { id: "scoping-3", stage: 0, task: "Book the intake call", who: "Jem", when: "Thu 5 Nov", done: true },
      { id: "scoping-4", stage: 0, task: "Hold the intake call", who: "Sam, Ed, Jem", when: "Thu 5 Nov", done: true },
      { id: "scoping-11", stage: 0, task: "Send Jem times for your remaining Big 5 sessions", who: "Sam", when: "before Wed 11 Nov", done: true },
      { id: "scoping-2", stage: 0, task: "Fix the influencer markup formula in the master sheet (20% to 5%)", who: "Allyssa", when: "to confirm" },
      { id: "scoping-1", stage: 1, task: "Pick one quote template (branded Xero quote)", who: "Ed, Sam", when: "Thu 5 Nov", done: true },
      { id: "scoping-10", stage: 1, task: "Options: where Barry lives, and what replaces Productive", who: "Jem", when: "Thu 5 Nov", done: true },
      { id: "scoping-12", stage: 1, task: "Pick where Barry lives and what replaces Productive", who: "Ed, Sam", when: "Tue 10 Nov" },
      { id: "scoping-13", stage: 1, task: "Confirm whether Munich invoices from Xero or a German system", who: "Ed", when: "to confirm" },
      { id: "scoping-16", stage: 1, task: "Check which email Sam's Claude Console invite went to, so he can accept it", who: "Micky (Jem to ping)", when: "to confirm" },
      { id: "scoping-15", stage: 1, task: "Work out the Munich version of the quote and finance side (Qonto, DATEV). Not urgent, but don't build everything around Xero", who: "to confirm", when: "to confirm" },
      { id: "scoping-8", stage: 1, task: "Update the rate cards into one live source: per client, per role, AU and Germany", who: "Allyssa, Ed", when: "to confirm" },
      { id: "scoping-9", stage: 1, task: "Record 20 to 30 minutes on how you want to price from now on (Barry's context). Ed is booking it in with Sam and Jem", who: "Ed, Sam", when: "w/c Mon 7 Dec (Sam back Wed 9 Dec)" },
      { id: "scoping-5", stage: 1, task: "Decide time-based or output-based pricing (its own session)", who: "Ed, Fergus, Jem", when: "to confirm" },
      { id: "scoping-6", stage: 2, task: "Build Barry as an org skill in Claude Team on the approved quote formats", who: "Jem", when: "by end of January" },
      { id: "scoping-17", stage: 1, task: "Lock one rate card and the Xero quote", who: "Ed, Sam, Jem", when: "by Fri 18 Dec" },
      { id: "scoping-7", stage: 3, task: "Run three real scopes through it with the owners", who: "Allyssa, Sam", when: "to confirm" },
      { id: "scoping-18", stage: 4, task: "Barry live as an org skill in Claude Team", who: "Jem", when: "end of January" },
    ],
    notes: [MINUTES_DEC3, DATES_DEC2, CONNECT_DEC2, LEADERSHIP_PREREAD, WEEKLY_UPDATE, DEADLINES_REPLY, PROGRESS_CHECK, {
      date: "Wed 11 Nov", title: "Slack update", who: "Sam, Jem",
      heard: ["Sam sent times for his three remaining Big 5 sessions, all after he's back. His Claude Console invite hasn't reached his inbox yet."],
      decided: ["Booked: timesheets Tue 17 Nov and budgets and invoicing Thu 19 Nov, both 10:30 Munich time.", "Jem asked to move task management to Thu 19 Nov at 13:15 Munich, as Fri 20 is his day off."],
      open: ["Sam to confirm the task management time."],
      actions: [{ task: "Ping Micky about which email Sam's Console invite went to", who: "Jem", when: "to confirm" }],
    }, {
      date: "Thu 5 Nov", title: "Slack update", who: "Sam",
      heard: [
        "Australia runs everything through Xero. Munich banks with Qonto and uses DATEV for reconciliation.",
        "So the quote and finance side will always need a Munich and an Australian version. It doesn't need solving now; Sam wants it on the page so nothing gets built only around Xero.",
        "Sam is reading the options and will pick with Ed.",
      ],
      open: [
        "Sam is still working out times for the three sessions owed (timesheets, budgets and invoicing, task management). The booking link only shows him 1am to 6am Munich time. He's out from Wed 11 Nov and back the week after.",
        "Whether Munich's invoices themselves come from a German system is still to confirm.",
      ],
    }, {
      date: "Thu 5 Nov", title: "Intake", who: "Ed, Sam, Allyssa, Jem",
      heard: [
        "Ed built Barry in Claude after the resource manager left. Only Ed and Allyssa use it. It drafts the scope from the master sheet, rate cards and past scopes; Ed adjusts.",
        "Europe scopes on day rates plus a 10% production fee. Sam builds it, Will checks it.",
        "Quotes go out as Xero, Excel PDFs and emails, sometimes with columns left showing.",
        "Work slips through: Munich missed about $60K of invoicing last year and about $170K the year before.",
        "Rate cards haven't been updated since last year, and several clients have their own version.",
      ],
      decided: [
        "Default quote: a branded Xero quote with a summary and grouped lines (pre-production, production, post-production, hard costs). Full breakdown only when the client asks.",
        "Barry is the base. It only outputs approved formats and flags the right senior in Slack at a judgement call.",
        "The final gut check on price stays with a senior.",
        "Productive is not renewed in March (Ed).",
      ],
      open: ["Where Barry lives in Claude, and what replaces Productive. Options are in Documents."],
      actions: [
        { task: "Update the rate cards into one live source", who: "Allyssa, Ed", when: "to confirm" },
        { task: "Send times for the remaining Big 5 sessions", who: "Sam", when: "before Wed 11 Nov" },
        { task: "Pick from the options", who: "Ed, Sam", when: "Tue 10 Nov" },
      ],
    }, {
      ...KICKOFF,
      heard: ["Around 10 different quote styles went out in 4 weeks. Ed wants one standard.", "The influencer markup in the master scoping sheet is 20% because of a formula error. It was meant to be 5%.", "Around 70% of the business is retainer."],
      decided: ["Ed and Sam standardise the quote and define what should trigger automation.", "Time-based versus output-based pricing gets its own session."],
    }],
    docs: [
      { id: "options", title: "The options", date: "Thu 5 Nov", line: "Where Barry lives, the rate card, the quote, replacing Productive. One page.", body: SCOPING_OPTIONS },
      { id: "transcript", title: "Intake call transcript", date: "Thu 5 Nov", line: "The full call, for pasting into Claude.", body: SCOPING_TRANSCRIPT },
    ],
  },
  {
    id: "timesheets", n: 2, name: "Timesheets", short: "Timesheets",
    owner: "Micky (AU) and Sam (EU)", with: "Ed, Allyssa",
    tools: "Productive",
    done_looks_like: "Near-automatic entry with no chasing. People confirm a draft in about two minutes a day.",
    tldr: "Timesheets are late, thin and nobody visibly uses them, so nobody fills them in well. This job has Claude draft each person's day from their calendar, Granola, Slack and Productive, then ask them to confirm in two minutes. Nothing submits on its own. A weekly capacity brief and a monthly close-out give the data a reader, which is the real fix.",
    quick: "The priority job for the next two weeks. Micky has folded Nicky's, Lucy's and Fergus's prompts into one draft skill and is sharing it with the testers (Stef, Fergus, Lucy, Nicky) for Friday's timesheets, with feedback on Mon 7 Dec. Go-live date to confirm: Jem's dates say Mon 14 Dec, Fergus's minutes say final trial that week and rollout the week after.",
    stage: 3,
    now: "Testing, and the priority job for the next two weeks. Micky has combined Nicky's, Lucy's and Fergus's prompts (Fergus's is the one Max uses) into one draft skill, set to run every Monday morning for the previous week, and shared it with Jem on Thu 3 Dec. On Fri 4 Dec she said she will share it with the testers herself that afternoon and gather their feedback on Mon 7 Dec; she asked Jem to send any builds of his own to go out with it. Testers: Stef, Fergus, Lucy and Nicky. Dates: first test on Friday's timesheets, second round mid next week, live Mon 14 Dec if both rounds come back clean, then installed together with a walkthrough at the next training session (Fergus's minutes put the final trial in that week and rollout the week after; which stands is to confirm). Before it goes to everyone, Fergus's new workplace surveillance policy gets a lawyer's check (Ed) and every staff member signs it. Timesheets stay in Productive; the Productive review is Tue 8 Dec.",
    next: { what: "Micky shares the combined skill with the testers to use on Friday's timesheets, then gathers their feedback", who: "Micky, with Stef, Fergus, Lucy and Nicky", when: "Fri 4 Dec, feedback Mon 7 Dec" },
    todos: [
      { id: "timesheets-3", stage: 0, task: "Intake call with Micky", who: "Micky, Jem", when: "Thu 29 Oct", done: true },
      { id: "timesheets-4", stage: 0, task: "Write the plan as a brief for Micky", who: "Jem", when: "Thu 29 Oct", done: true },
      { id: "timesheets-5", stage: 1, task: "Answer the six checks in the brief (Productive plan, booking settings, works council, volunteers, long bookings, baseline)", who: "Micky", when: "to confirm" },
      { id: "timesheets-1", stage: 1, task: "Book and run the workshop", who: "Jem", when: "to confirm" },
      { id: "timesheets-6", stage: 1, task: "Get employment-law advice before the pilot (NSW notice, Munich works council)", who: "Micky", when: "to confirm" },
      { id: "timesheets-10", stage: 1, task: "Timesheets session with Sam (Munich side). Rebook: the 17 Nov slot didn't happen", who: "Sam, Jem", when: "to confirm" },
      { id: "timesheets-11", stage: 1, task: "Check the Claude settings let staff create their own skills (Lucy is blocked)", who: "to confirm", when: "to confirm" },
      { id: "timesheets-12", stage: 1, task: "Send Micky a time for next week's catch-up, with timesheets on the agenda", who: "Jem", when: "next week (Micky back Mon 23 Nov)", done: true },
      { id: "timesheets-13", stage: 1, task: "Talk to Lucy about her timesheet setup and whether it changes the workshop and rollout", who: "Jem", when: "to confirm" },
      { id: "timesheets-14", stage: 1, task: "Bring Nicky in on timesheets (she used to sell an AI time-tracking product)", who: "to confirm", when: "to confirm" },
      { id: "timesheets-15", stage: 1, task: "Agree how to benchmark the AI change: admin time taken out, time moved to high-value work", who: "Fergus, Jem", when: "to confirm" },
      { id: "timesheets-16", stage: 1, task: "Combine the team's own timesheet setups into one skill (Micky combined Lucy's and Nicky's)", who: "Micky", when: "done by Wed 2 Dec", done: true },
      { id: "timesheets-17", stage: 4, task: "Go live if both test rounds come back clean: automated or semi-automated timesheets, no more manual entry. Install it together with a walkthrough at the next training session", who: "Micky, Jem", when: "Mon 14 Dec" },
      { id: "timesheets-18", stage: 1, task: "Add a line to the Monday timesheet nudges pointing people to the skill, and offer to help each person set it up", who: "Micky", when: "to confirm" },
      { id: "timesheets-21", stage: 3, task: "Test the timesheet skill this week and next. Check: did it get your hours and targets right? Did time land in the right client budgets? Did it miss anything, or count a meeting you didn't attend? Was the budget watch useful and accurate?", who: "Stef, Fergus, Lucy, Nicky", when: "this week and next (to Fri 11 Dec)" },
      { id: "timesheets-22", stage: 3, task: "Ask each tester the four questions, tighten the skill and trial it again; fix any bugs", who: "Micky", when: "Mon 7 Dec" },
      { id: "timesheets-23", stage: 3, task: "Send the team a timesheet summary on a schedule during the test", who: "Micky", when: "this week and next" },
      { id: "timesheets-24", stage: 3, task: "Export the timesheet skill Max uses and share it, with a sample of its output", who: "Fergus", when: "Wed 2 Dec", done: true },
      { id: "timesheets-25", stage: 3, task: "Compare the skills side by side (Lucy's, Nicky's and Fergus's) and fold the best of each into the combined one", who: "Micky (Jem offered to help)", when: "done Thu 3 Dec", done: true },
      { id: "timesheets-26", stage: 3, task: "Set the smallest timesheet entry, so the skill groups the day's work into blocks (15 minutes in Fergus's minutes) rather than one- or two-minute entries", who: "to confirm", when: "to confirm" },
      { id: "timesheets-27", stage: 3, task: "Get a lawyer to check the new workplace surveillance policy (Fair Work), kept separate from contracts. Fergus drafted it", who: "Ed", when: "before rollout" },
      { id: "timesheets-30", stage: 3, task: "Look over Micky's combined draft skill, set it up as a shared Claude project and share it with Micky, so the testers can start", who: "Jem", when: "before Fri 4 Dec" },
      { id: "timesheets-31", stage: 3, task: "Confirm the go-live dates: live Mon 14 Dec (Jem's dates) or final trial that week and rollout the week after (Fergus's minutes)", who: "Jem, Micky, Ed", when: "to confirm" },
      { id: "timesheets-28", stage: 4, task: "Everyone signs the updated workplace surveillance policy when automated timesheets go live", who: "to confirm", when: "at rollout" },
      { id: "timesheets-19", stage: 1, task: "Go back to Ed ready to move off Productive: list what else lives in it and what replaces it", who: "Jem, Micky", when: "January" },
      { id: "timesheets-20", stage: 1, task: "Resourcing & Capacity call: what Productive is used for, what works, what doesn't, and whether to switch tools or build some of it with Claude", who: "Micky, Ed, Fergus, Stef, Allyssa, Jem", when: "Tue 8 Dec" },
      { id: "timesheets-2", stage: 2, task: "Proof of concept: automate Jem's own Productive timesheet", who: "Jem", when: "to confirm" },
      { id: "timesheets-8", stage: 3, task: "4-week pilot with about 6 volunteers across both offices", who: "Micky, Sam", when: "to confirm" },
      { id: "timesheets-29", stage: 1, task: "Share the Productive set-up workflows for every department with Jem (Ed found the Client Service one), ahead of the Productive review", who: "Micky", when: "to confirm" },
      { id: "timesheets-9", stage: 4, task: "Go or no-go at a capacity meeting before the January rollout", who: "Ed, Micky", when: "before January" },
    ],
    notes: [{
      date: "Fri 4 Dec", title: "Slack update", who: "Micky",
      heard: [
        "Micky told Jem she will share the combined timesheet skill herself with Stef, Fergus, Lucy and Nicky this afternoon (Fri 4 Dec), for them to use on their timesheets.",
        "She will gather their feedback on Monday (Mon 7 Dec).",
        "She asked Jem to tell her if he has made any builds of his own, so they go out with it.",
      ],
      decided: ["Micky shares the skill with the four testers directly, rather than waiting for Jem's shared project."],
      actions: [
        { task: "Share the combined timesheet skill with Stef, Fergus, Lucy and Nicky", who: "Micky", when: "Fri 4 Dec (afternoon)" },
        { task: "Tell Micky about any timesheet builds of your own, so they go out with the skill", who: "Jem", when: "Fri 4 Dec" },
        { task: "Gather the testers' feedback", who: "Micky", when: "Mon 7 Dec" },
      ],
    }, {
      date: "Thu 3 Dec", title: "Slack update", who: "Micky",
      heard: [
        "Micky sent Jem the draft timesheet skill. It combines Nicky's, Fergus's and Lucy's prompts.",
        "She had made a Claude project for it but it was private and couldn't be switched to shared, so she couldn't invite Jem.",
        "She asked Jem to look it over, make a shared project and share it with her, so Nicky, Fergus, Stef and Lucy can test it on Fri 4 Dec.",
      ],
      actions: [
        { task: "Look over the skill, set it up as a shared project and share it with Micky", who: "Jem", when: "before Fri 4 Dec" },
        { task: "Test the combined skill", who: "Nicky, Fergus, Stef, Lucy", when: "Fri 4 Dec" },
      ],
    }, MINUTES_DEC3, {
      date: "Wed 2 Dec", title: "Slack update (Productive)", who: "Ed, Micky",
      heard: ["Ed found the Client Service workflows the team wrote when Productive was set up (every department did one), and asked Micky to share the full set with Jem."],
      open: ["Whether Micky has all the department workflows in one folder."],
      actions: [{ task: "Share the Productive set-up workflows for every department with Jem", who: "Micky", when: "to confirm" }],
    }, {
      date: "Wed 2 Dec", title: "Initiatives Connect (timesheets)", who: "Fergus, Ed, Micky, Jem",
      heard: [
        "Micky: she combined Nicky's and Lucy's prompts into a draft skill, set up to run every Monday morning for the previous week. Testers trial it this week, one more refinement round next week, then roll-out to the team.",
        "Ed asked for Fergus's skill (the one Max runs) to be looked at too, as agreed two weeks ago. Jem: compare all three for overlap and the best parts, then build the final one.",
        "Fergus's skill also suggests the right Productive job code. It can push entries into Productive as drafts to approve; Fergus thought that was a step too far, while Ed would rather approved timesheets submit straight in, and later feed live budget tracking for producers and PMs.",
        "Fergus: under the Fair Work Act Two Palms has to give staff a workplace surveillance notice and policy for this. He has drafted a new one, kept separate from contracts, covering automated timesheets, protecting systems and IP, and AI tools like Granola and Claude.",
        "The message to staff: timesheets are for client profitability data and giving people time back, not for watching keystrokes. Ed feels the team is already on board with that.",
        "Jem (his own notes): the setup has to be good for the system and the people, with oversight, not fully automatic with nobody checking.",
      ],
      decided: [
        "Timesheets are the priority job for the next two weeks.",
        "Testers: Nicky, Lucy, Fergus and Stef.",
      ],
      open: [
        "The smallest timesheet entry (15-minute blocks suggested).",
        "Whether approved timesheets log straight into Productive or stay drafts to approve.",
      ],
      actions: [
        { task: "Export Max's timesheet skill and share it with Micky", who: "Fergus", when: "Wed 2 Dec (done)" },
        { task: "Trial the combined skill and send feedback", who: "Nicky, Lucy, Fergus, Stef", when: "this week" },
        { task: "Get a lawyer to check the workplace surveillance policy", who: "Fergus", when: "before rollout" },
      ],
    }, {
      date: "Wed 2 Dec", title: "Slack update (later)", who: "Fergus, Jem",
      heard: [
        "Fergus sent Micky and Jem his timesheet skill (the .md file) and a PDF of what it produced for his week of 23 Nov. It looks back over the previous week every Monday, pulls from the calendar, Productive, Slack, Granola, Gmail and Drive, lists meetings not yet in Productive, estimates the work in between with evidence and a confidence rating, and flags duplicates, missing job codes and weeks over hours.",
        "Each person gets a private page, unticks anything wrong and approves; it then logs into their own Productive. It can't edit or delete existing entries and skips anything already logged. It only looks at Two Palms work and never tracks keystrokes or screens.",
        "For Fergus's week it found about 7 hours he hadn't logged, mostly work between meetings.",
        "Jem told Micky that Fergus's skill was on its way so she can run all three side by side before the next round, and offered to do it with her.",
      ],
    }, {
      date: "Wed 2 Dec", title: "Slack update", who: "Micky, Ed",
      heard: [
        "Micky suggested Stef and Fergus as testers for the timesheet skill.",
        "Ed said that if timesheets hadn't moved in two weeks, nobody was holding the actions to account, and the progress updates weren't capturing what was happening. He also said Fergus has built a skill too, and he expected a recommendation on the best way forward, not just Lucy's skill rolled out.",
        "Micky explained: at her catch-up with Jem last week they decided not to build from scratch, because some of the team had their own versions. She asked Lucy and Nicky for theirs and had Claude combine the best of both into one skill. It is in Claude now, shared with Jem, Stef and Fergus.",
        "Ed asked for human eyes over AI before any messages get sent.",
      ],
      decided: [
        "Testers: Stef and Fergus, plus Lucy and Nicky trialling the updated version this week.",
        "On Mon 7 Dec Micky asks each tester four questions, tightens the skill and trials it again.",
        "What testers check: did it get your hours and targets right? Did time land in the right client budgets? Did it miss anything, or count a meeting you didn't attend? Was the budget watch useful and accurate?",
        "Milestones (Ed proposed, Micky confirmed): test this week and next, semi-automated, with a summary sent to the team on a schedule and any bugs fixed. Live from Mon 14 Dec, automated or semi-automated. No more manual timesheets.",
        "After testing, the team gets walked through it in a training session.",
      ],
      open: ["Whether Fergus's own timesheet skill gets compared or folded in, as Ed expected."],
      actions: [
        { task: "Test the skill and answer the four questions", who: "Stef, Fergus, Lucy, Nicky", when: "this week and next" },
        { task: "Collect feedback, tighten and trial again", who: "Micky", when: "Mon 7 Dec" },
        { task: "Go live, no more manual timesheets", who: "Micky, Jem", when: "Mon 14 Dec" },
      ],
    }, DATES_DEC2, CONNECT_DEC2, LEADERSHIP_PREREAD, WEEKLY_UPDATE, DEADLINES_REPLY, PROGRESS_CHECK, {
      date: "Mon 30 Nov", title: "Update", who: "Jem",
      heard: ["Correction: the timesheet setup being shared is Lucy's. Jem asked Lucy for it as a skill file today."],
      actions: [{ task: "Send Jem the timesheet skill file", who: "Lucy", when: "before training" }],
    }, {
      date: "Fri 27 Nov", title: "Email update", who: "Micky",
      heard: [
        "Micky sent an invite for Resourcing & Capacity V.02 on Tue 8 Dec, 11am Bangkok time, with Ed, Fergus, Stef, Allyssa and Jem.",
        "The Productive renewal comes up at the end of February. The call looks at what Productive is used for, what is working and what isn't, how things run now and how they could change.",
      ],
      decided: ["The Productive review is booked for Tue 8 Dec: another tool, or build some or all of it with Claude."],
      open: ["Whether this brings forward the January conversation with Ed about moving off Productive."],
      actions: [{ task: "Resourcing & Capacity call on Productive", who: "Micky, Ed, Fergus, Stef, Allyssa, Jem", when: "Tue 8 Dec" }],
    }, {
      date: "Wed 25 Nov", title: "Jem and Micky catch-up (timesheets)", who: "Micky, Jem",
      heard: [
        "Staff have started automating their own timesheets. Lucy built one without being asked.",
        "Ed wants to drop Productive. The plan was always to phase it out at some point; there is no rush yet.",
        "Lucy's setup is the one to share as the team's timesheet skill.",
        "Micky's Monday timesheet report already has Claude nudge people on Slack who haven't filled theirs in.",
      ],
      decided: [
        "No team-wide system change before January. Through December people get better at timesheets themselves, with the shared skill.",
        "Next week's AI training (the skills session, after this week's connectors session) installs the timesheet skill with everyone, on laptops. Everyone has to do timesheets, so it is worth doing together.",
        "In January, Jem and Micky go back to Ed ready to move off Productive for timesheets, and work out what else lives in it.",
      ],
      open: [
        "What else runs in Productive beyond timesheets, and what replaces each part.",
        "Whether the six checks and the workshop in the brief are still needed, or the group install covers it.",
      ],
      actions: [
        { task: "Check Lucy's timesheet skill works, ready to share", who: "Jem", when: "before next week's AI training" },
        { task: "Install the timesheet skill with the team", who: "Jem", when: "next week's AI training session" },
        { task: "Point people to the skill in the Monday nudges and offer one-to-one help", who: "Micky", when: "to confirm" },
        { task: "Go back to Ed on moving off Productive", who: "Jem, Micky", when: "January" },
      ],
    }, {
      date: "Wed 18 Nov", title: "AI training (timesheets segment)", who: "Lucy, Jem",
      heard: [
        "At this week's AI training Lucy walked the team through her timesheet setup, as agreed on Slack.",
        "How she did it: she asked Claude to write the prompt for her, fixed what it got wrong (it missed some of what she wanted), did a trial run, then had it show a table to approve before anything goes into Productive. It took her a couple of hours, on and off.",
        "Jem told the team Micky, Lucy and Fergus have each tried automating their own timesheets, and that he and Micky are working on one Two Palms-wide version.",
      ],
      open: ["Whether Lucy's approve-a-table step becomes the standard for the team-wide version."],
    }, {
      date: "Wed 18 Nov", title: "Initiatives Connect", who: "Fergus, Ed, Stef, Jem",
      heard: [
        "Timesheet compliance is about 50%, and the data that does come in is probably not accurate.",
        "Fergus has his own setup: Claude reads his email, diary, Slack, Granola and Drive activity and gives him a draft timesheet. It doesn't push to Productive yet; that would be the next step.",
        "Lucy has automated her own timesheets (Stef raised it).",
        "Fergus and Ed discussed an effective rate card with the CFO as a KPI: profit per client and per project, and better capacity planning.",
        "Ed pointed out Nicky used to sell an AI time-tracking product, so she knows the pitfalls and the team's worries.",
      ],
      decided: [
        "Timesheets are paused while Micky is away; Jem picks it up with her on her return.",
        "Automation is there to help people, not to track or cut them.",
        "Whatever method is chosen has to be the same for everyone.",
      ],
      open: [
        "A leadership question: stop manual timesheets and have people approve a draft built from their activity, or go fully automatic and accept it won't be 100% right. Even 75% right would beat today.",
        "Whether Lucy's setup changes the workshop and the team-wide rollout.",
        "How to benchmark the AI change, e.g. more time on creative and strategy, less on admin, for next year's Best Place to Work entry.",
      ],
      actions: [
        { task: "Talk to Lucy about her timesheet setup", who: "Jem", when: "to confirm" },
        { task: "Pick timesheets back up with Micky", who: "Micky, Jem", when: "next week (Micky back Mon 23 Nov)" },
        { task: "Bring Nicky in on timesheets", who: "to confirm", when: "to confirm" },
        { task: "Agree how to benchmark the AI change", who: "Fergus, Jem", when: "to confirm" },
      ],
    }, {
      date: "Wed 18 Nov", title: "Slack update", who: "Lucy, Jem",
      heard: ["Lucy sent Jem her timesheet instructions: Claude builds a draft from her Calendar, Granola, Gmail, Slack and Productive bookings, matches each block to a client project, and shows her a table to OK before it logs anything in Productive. It lives in a Claude project for now, not a skill yet."],
      decided: ["Lucy agreed to walk the team through how she set it up at training."],
    }, {
      date: "Wed 18 Nov", title: "Update", who: "Jem",
      heard: ["The Munich session with Sam listed for Tue 17 Nov didn't happen: Sam was away. To rebook."],
    }, {
      date: "Tue 17 Nov", title: "Slack update", who: "Micky, Jem",
      heard: ["Micky said she still needs to dig into timesheets. She is out of the office from 3pm today and back Mon 23 Nov.", "Jem has heard Stef, and maybe one other person, are already trying to automate parts of it."],
      decided: ["Micky and Jem will go through timesheets together at a catch-up next week. Jem will send the time."],
      actions: [{ task: "Send Micky a time for next week's catch-up, with timesheets on the agenda", who: "Jem", when: "next week (Micky back Mon 23 Nov)" }],
    }, {
      date: "Mon 16 Nov", title: "Slack update", who: "Lucy",
      heard: ["In the #tpm_ai_training thread on Micky's timesheet setup, Lucy said she has been trying to set up her own timesheet and email-triage skills, but Claude tells her she is blocked, possibly by company settings. She asked Jem whether the team has permission to create skills yet."],
      open: ["Whether the Two Palms Claude settings let staff create their own skills. Until that is sorted, Micky's skill file can't be pasted in by others."],
      actions: [{ task: "Check the Two Palms Claude settings allow staff to create skills, and reply to Lucy", who: "to confirm", when: "to confirm" }],
    }, {
      date: "Thu 12 Nov", title: "Slack update", who: "Micky, Stef, Jem",
      heard: ["Micky has set Claude up to do the timesheet chasing for her, so she no longer chases people by hand. She shared it in #tpm_ai_training as a tick for her time problem."],
      decided: ["Her next step: make filling in timesheets easier, ideally fully automated.", "Later in the thread Stef asked for the same setup. Jem said Micky will package it as a skill file anyone can paste in."],
      open: ["How her chasing setup works, and whether it slots into the Phase 1 plan (private daily drafts) or the pilot."],
      actions: [{ task: "Package the timesheet-chasing setup as a skill file others can paste in", who: "Micky", when: "to confirm" }],
    }, {
      date: "Wed 11 Nov", title: "Slack update", who: "Sam, Jem",
      decided: ["Timesheets session with Sam booked for Tue 17 Nov, 10:30 Munich time (8:30pm Sydney). Ed and Allyssa can join if they want."],
    }, {
      date: "Thu 29 Oct", title: "Intake: Timesheet chat", who: "Micky, Jem",
      heard: ["The problem is purpose and ownership, not the tool. Nobody visibly uses the data and nobody owns close-out.", "Productive's booking-based tracking turns timesheets into a copy of the plan, which hides over-servicing.", "Small rewards like half days off didn't stick."],
      decided: ["Phase 1: Claude drafts each person's timesheet privately every afternoon; they confirm by text or voice. Nothing submits on its own.", "Plus a weekly capacity brief and a monthly close-out.", "Phase 2 if it fails: only contractors and freelancers log time. Munich still has to record working time by law."],
      open: ["Which Productive plan Two Palms is on decides how it gets built."],
      actions: [{ task: "Answer the six checks", who: "Micky", when: "to confirm" }, { task: "Book the workshop", who: "Jem", when: "to confirm" }],
    }, { ...KICKOFF, heard: ["Micky owns timesheets in Australia for now, a future Group Account Director later. Sam owns Munich."] }],
    docs: [{ id: "brief", title: "Timesheets: the plan", date: "Thu 29 Oct", line: "The full brief: root causes, the system, the pilot, watch-outs.", body: TIMESHEETS_BRIEF }],
  },
  {
    id: "reporting", n: 3, name: "Retainer and project reporting", short: "Reporting",
    owner: "Stef (Stefanie Jung)", with: "Fergus (the client's voice)",
    tools: "Sprout Social (Turo, Owala; Zambrero moving to it by end Nov), Sprinklr for Netflix (client's tool), Brandwatch for Zambrero until the move, Klear plus creator screenshots for talent. Fergus's spreadsheet-to-portal as the front end. Logins live in NordPass",
    done_looks_like: "Exports land in a Drive drop-zone, Claude turns them into one standard table, code does the maths, Claude writes the so-what, a check flags gaps, the owner approves in Slack, the portal renders it. One locked template. Nobody copies numbers.",
    tldr: "Every client report is built by hand: someone pulls numbers out of Sprout, Sprinklr or Brandwatch, pastes them into a spreadsheet, and the spreadsheet feeds Fergus's client portal. The portal is good. This job automates the pipe behind it: exports land in a drop-zone, Claude turns them into one standard table, code does the maths, Claude writes the so-what, a check flags gaps, the owner approves in Slack. One locked template, no knobs. First live report is Turo in December.",
    quick: "Stef's pack is in, so we're planning. One Sprout client (Turo), one monthly report, run beside the manual one and live 18 December. Netflix and talent follow in January.",
    stage: 1,
    now: "Stef's pack is in (client list, three reports, six level-up ideas). Pilot proposed: Turo, November's monthly report, built from a Sprout export and run beside Taryn's manual one. Live 18 Dec. Fergus's PR reports and level-up ideas are in. Two inputs still block the build: the raw Sprout export and the Sprout plan tier.",
    next: { what: "Send the raw Sprout export behind Turo October and confirm which Sprout plan Two Palms is on (Stef handed this to Taryn, Wed 2 Dec)", who: "Taryn", when: "to confirm" },
    todos: [
      { id: "reporting-2", stage: 0, task: "Book the intake call", who: "Jem", when: "Thu 5 Nov", done: true },
      { id: "reporting-3", stage: 0, task: "Put the 20 intake questions in the invite", who: "Jem", when: "Wed 4 Nov", done: true },
      { id: "reporting-4", stage: 0, task: "Hold the intake call", who: "Stef, Fergus, Jem", when: "Thu 5 Nov", done: true },
      { id: "reporting-9", stage: 0, task: "List every client with reports: who handles the data now, which platform it comes from, who has the logins", who: "Stef", when: "Tue 17 Nov", done: true },
      { id: "reporting-6", stage: 0, task: "Share 2 or 3 current reports (Turo October, OM SYSTEM talent wrap, Zambrero October portal)", who: "Stef", when: "Tue 17 Nov", done: true },
      { id: "reporting-10", stage: 0, task: "Level-up ideas from a Claude brainstorm off the transcript (Stef's six and Fergus's are in)", who: "Stef, Fergus", when: "Mon 30 Nov", done: true },
      { id: "reporting-15", stage: 0, task: "Read Stef's pack and reply with next steps", who: "Jem", when: "Wed 18 Nov", done: true },
      { id: "reporting-16", stage: 0, task: "Send Jem your 2 or 3 PR reports (Forward portal and the spreadsheets behind them)", who: "Fergus", when: "Mon 30 Nov", done: true },
      { id: "reporting-5", stage: 1, task: "Agree the pilot: Turo, November monthly report, Taryn as the AM, run beside the manual version, not sent to the client", who: "Stef, Fergus, Jem", when: "to confirm", done: false },
      { id: "reporting-17", stage: 1, task: "Send the raw Sprout export (CSV or XLSX) behind the Turo October report, plus the Zambrero monthly template", who: "Stef, Taryn", when: "to confirm" },
      { id: "reporting-18", stage: 1, task: "Confirm which Sprout plan Two Palms is on and whether the Xane account is switching (Advanced has an API; anything below means a human clicks Export)", who: "Taryn, Stef", when: "to confirm" },
      { id: "reporting-19", stage: 1, task: "Write the one-page definition of live for 18 Dec, both of you sign it", who: "Jem writes, Stef and Fergus sign", when: "to confirm" },
      { id: "reporting-20", stage: 1, task: "Write the data model: what one post row looks like, and the sheet layout the portal reads", who: "Jem", when: "to confirm" },
      { id: "reporting-11", stage: 1, task: "Write the project plan and timeline from the pack (pilot now, Netflix and talent in January, product ideas to Ed)", who: "Jem", when: "to confirm" },
      { id: "reporting-21", stage: 1, task: "Tell Ed: level-up ideas 2 to 5 are a client-facing product, outside the signed scope unless he places it in Systems and Tools", who: "Jem", when: "to confirm" },
      { id: "reporting-22", stage: 1, task: "Move the Zambrero portal password out of the shared pack doc into NordPass with the rest", who: "Stef", when: "to confirm" },
      { id: "reporting-23", stage: 1, task: "Tell Taryn she is on the pilot and what a month looks like for her (export, drop, review the exception list)", who: "Stef", when: "to confirm" },
      { id: "reporting-7", stage: 2, task: "Build the pilot: drop-zone, Claude normalises the Sprout export into the standard table, code computes deltas and KPI status, Claude writes the so-what, the running top 3 and bottom 3 tracker accrues", who: "Jem", when: "to confirm" },
      { id: "reporting-12", stage: 2, task: "Build the check before anything goes out (missing posts, numbers against the source file, out-of-range values, branding), then the Slack ping to the owner", who: "Jem", when: "to confirm" },
      { id: "reporting-24", stage: 2, task: "Run Turo October through it as the dry run, compare against Taryn's October report", who: "Jem, Taryn", when: "to confirm" },
      { id: "reporting-25", stage: 3, task: "Turo November: export dropped, automated report built, Taryn's manual one built in parallel", who: "Taryn, Jem", when: "early Dec, to confirm" },
      { id: "reporting-8", stage: 3, task: "Sign off the automated version against the manual one: errors, hours saved, what the exception list caught", who: "Stef, Fergus", when: "by Fri 18 Dec" },
      { id: "reporting-26", stage: 3, task: "Run two more cycles in parallel before anything goes to a client", who: "Taryn, Stef", when: "Jan and Feb, to confirm" },
      { id: "reporting-27", stage: 4, task: "Netflix track: build on Shainah's weekly inputs doc, Sprinklr exports, four cadences", who: "Jem, Shainah", when: "January, to confirm" },
      { id: "reporting-13", stage: 4, task: "Talent track: Klear export plus a typed creator form, screenshots as evidence only; automate the creator data requests and reminders from the contracts", who: "Jem, talent team", when: "January, to confirm" },
      { id: "reporting-28", stage: 4, task: "Move the portal to a Two Palms domain with Workspace sign-in before any regulated client (Bank First) or Netflix goes near it", who: "Jem, Micky", when: "to confirm" },
      { id: "reporting-14", stage: 4, task: "Lock the template and roll it out client by client (Owala, Zambrero once on Sprout, then the rest)", who: "Stef, Fergus", when: "to confirm" },
    ],
    notes: [{
      date: "Wed 2 Dec", title: "Slack update", who: "Jem, Stef",
      heard: [
        "Jem asked Stef for the two things still holding up the Turo pilot for 18 Dec: the raw Sprout export behind the Turo October report (CSV or XLSX), and which Sprout plan Two Palms is on.",
        "Stef looped in Taryn, who can provide both directly.",
      ],
      decided: ["Taryn sends the Sprout export and confirms the Sprout plan, rather than Stef."],
      open: ["When Taryn can send them. No date given yet."],
      actions: [{ task: "Send the raw Sprout export behind Turo October and confirm the Sprout plan", who: "Taryn", when: "to confirm" }],
    }, DATES_DEC2, CONNECT_DEC2, LEADERSHIP_PREREAD, WEEKLY_UPDATE, FERGUS_PR, DEADLINES_REPLY, PROGRESS_CHECK, {
      date: "Mon 23 Nov", title: "Slack update", who: "Nicky, Stef",
      heard: [
        "Zambrero have sent a list of requests for their reporting dashboard. Stef is working through them with Claude.",
        "One of the requests: they want the total campaign budget on campaign reports (fees, production and paid), not just the paid amplification spend.",
      ],
      decided: [
        "Nicky: leave the total-budget request for now. Showing it live would mean connecting the finance tools, which is a much bigger job than Zambrero realise.",
      ],
      open: [
        "Whether total campaign budget belongs in the reporting build later. It touches the Finance job, so it is parked rather than dropped.",
      ],
    }, {
      date: "Wed 18 Nov", title: "Stef's pack, and the plan", who: "Stef, Jem",
      heard: [
        "Who reports on what: Netflix ANZ (Shainah; weekly, monthly, quarterly, yearly plus ad hoc; Sprinklr, the client's tool; the weekly is already part-drafted by Claude from an inputs doc). Zambrero always-on and campaigns (Gee for social, Fergus and Karri for PR; Brandwatch, likely moving to Sprout by end of November; the only portal client; paid is in scope; creator data comes in by email). Turo and Owala (Taryn; Sprout; monthly). Bank First (Gee; retainer from 1 Oct, no report yet, no access yet). Talent campaigns (Klear, the INT KPI tracker, creators emailing screenshots).",
        "Time: about 2 to 3 hours per social report per client per month. Talent about the same. Netflix roughly the same per report but there are many more of them.",
        "All client logins are in NordPass. Still open: what each SOW says versus what gets delivered. Zambrero's monthly reporting meeting is out of scope, for example.",
        "Stef's six level-up ideas: automate our own reporting; a live portal for social and talent with KPI progress; one integrated launch report including the client's own activity; a forward look (listening, trends, what to do next); a Two Palms Social Update newsletter per client; a running what-works tracker. She reckons four of the six are billable.",
      ],
      decided: [
        "Pilot is Turo: Sprout, monthly, Taryn, no regulator, and the report Stef called closest to the baseline. November's report, built from a Sprout export in the drop-zone, run beside Taryn's manual one. That is what live on 18 Dec means. To be confirmed by Stef and Fergus.",
        "The money is not in hours saved. At 2 to 3 hours a report it is a day or two a month across the clients. The money is in ideas 2 to 5, which are a product, not a report. They go to Ed before anyone prices them.",
        "Idea 6, the running what-works tracker, is free inside the pilot: the code keeps each month's top and bottom three.",
        "Netflix is track two, January, built on Shainah's inputs doc rather than from zero. Talent is January too: Klear export plus a typed creator form.",
        "Bank First stays out until the portal is on a Two Palms domain with proper sign-in.",
      ],
      open: [
        "Which Sprout plan Two Palms is on, and whether the Xane account switches. Decides whether the pilot can pull from the API or starts from a human export.",
        "Fergus's PR reports and his own level-up ideas.",
        "The pack has the Zambrero portal password in plain text. It needs to come out of the doc.",
      ],
      actions: [
        { task: "Raw Sprout export behind Turo October, plus the Zambrero monthly template", who: "Stef, Taryn", when: "to confirm" },
        { task: "Confirm the Sprout plan and the Xane account", who: "Stef", when: "to confirm" },
        { task: "PR reports", who: "Fergus", when: "to confirm" },
        { task: "Definition of live, data model, project plan", who: "Jem", when: "to confirm" },
        { task: "One line to Ed on the product ideas and scope", who: "Jem", when: "to confirm" },
      ],
    }, {
      date: "Tue 17 Nov", title: "Slack update", who: "Stef",
      heard: ["Stef sent Jem the reporting pack from the intake as a Claude page: the client list (who builds each report, which platform, who holds the logins), three current reports, and her first pass at the level-up ideas. She asked what the next steps are."],
      decided: ["The client list and current reports are in, so the plan can be written."],
      open: ["Fergus's own level-up ideas have not come in yet."],
    }, {
      date: "Tue 10 Nov", title: "Slack update", who: "Stef",
      heard: ["Jem reminded Stef the call notes and transcript are in Backstage, and that the plan waits on the client list and 2 or 3 current reports."],
    }, {
      date: "Thu 5 Nov", title: "Intake", who: "Stef, Fergus, Jem",
      heard: [
        "How often and how deep each report goes depends on the client's contract: weekly, monthly, quarterly or yearly. There's a baseline social and talent template deck.",
        "Most clients report from Sprout Social; Zambrero and Netflix use their own platforms. Some clients include paid as well as organic.",
        "Fergus built a client portal that turns a spreadsheet into a password-protected dashboard. It has run for 5 or 6 Zambrero campaigns, and Stef extended it for an integrated PR and social campaign. Clients love it and no end-of-campaign decks have been needed.",
        "The spreadsheet is filled by hand (now partly by dropping posts into Claude), so the numbers are only as current as the last entry, and gaps or mistakes slip through.",
        "Influencer results have no shared platform: managers email each influencer for their backend stats.",
      ],
      decided: [
        "Keep the portal as the front end. The job is moving the data: the spreadsheet fills itself from each platform, nobody copies numbers.",
        "How it connects (settled after the call, 5 Nov): not by Claude logging into Sprout or the other platforms with stored logins. No vendor supports it, 2FA breaks it, and it would put client logins inside a bot. Instead: exports land in a Drive drop-zone per client, Claude turns them into one standard table, code does the maths, Claude writes the so-what. Paid connectors start snapshotting Meta, IG and TikTok now, because TikTok only keeps about 60 days of history.",
        "First live report by 18 Dec: one Sprout-based client, one monthly report, run alongside the manual version for three cycles. Not Zambrero, Netflix or Bank First.",
        "A check runs before anything reaches the team, then the owner gets a Slack ping to approve. Nobody adds their own version of the report: leadership locks one template.",
        "Influencer data requests and reminders get sent automatically, based on the contracts in the client folders.",
        "Map the upgrades and paid add-ons first (more frequent reporting, next month's briefs built from the insights) so the build is planned with them in mind. The core can still be built first.",
      ],
      open: [
        "What the people who enter the data today do with the time they get back.",
        "Fergus wants a separate conversation on standardising operational documents (WIP docs, timelines, follow-up emails).",
      ],
    }, { ...KICKOFF, heard: ["Nobody owns reporting today. Ed proposed Stef, with Fergus as the client's voice."] }],
    docs: [
      { id: "plan", title: "The plan, v1", date: "Wed 18 Nov", line: "Pilot, tracks, what live means, who does what. One page.", body: REPORTING_PLAN },
      { id: "transcript", title: "Intake call transcript", date: "Thu 5 Nov", line: "The full call, for pasting into Claude.", body: REPORTING_TRANSCRIPT },
      { id: "intake", title: "Intake questions", date: "Wed 4 Nov", line: "The 20 questions for the intake call.", body: REPORTING_INTAKE },
    ],
  },
  {
    id: "finance", n: 4, name: "Budgets, invoicing, recon", short: "Budgets and recon",
    owner: "Ed and Sam", with: "to confirm",
    tools: "Productive, Xero in Australia, Qonto and DATEV in Munich",
    done_looks_like: "To shape at intake.",
    tldr: "Budgets, invoicing and reconciliation run across Productive and a finance tool still to be confirmed. This job starts with an intake with Ed and Sam to map how money moves from a signed scope to a paid invoice, where it goes wrong, and which steps a system can own. Nothing is scoped until the finance tool is named.",
    quick: "Not started: Sam co-owns it and is away until 9 Dec. Dates: intake with Sam by Fri 18 Dec, live by end of March, built for Xero in Australia and Qonto and DATEV in Munich from day one.",
    stage: -1,
    now: "Not started. Sam co-owns this and was away, so the intake didn't happen. Finance tools are confirmed: Xero in Australia, Qonto and DATEV in Munich. Sam is out until 9 Dec, so the intake lands after that.",
    next: { what: "Rebook the intake call. Ed and Allyssa especially welcome, as the rate card sits with them", who: "Sam, Jem", when: "after Sam is back on 9 Dec, by Fri 18 Dec" },
    todos: [
      { id: "finance-1", stage: 0, task: "Confirm the finance tool", who: "Ed", when: "to confirm", done: true },
      { id: "finance-2", stage: 0, task: "Book the intake call", who: "Jem", when: "Wed 11 Nov", done: true },
      { id: "finance-3", stage: 0, task: "Hold the intake call", who: "Sam, Jem (Ed, Allyssa)", when: "by Fri 18 Dec" },
      { id: "finance-4", stage: 4, task: "Budgets, invoicing and recon live", who: "Sam, Jem", when: "end of March" },
    ],
    notes: [MINUTES_DEC3, DATES_DEC2, CONNECT_DEC2, LEADERSHIP_PREREAD, WEEKLY_UPDATE, DEADLINES_REPLY, PROGRESS_CHECK, {
      date: "Wed 18 Nov", title: "Update", who: "Jem",
      heard: ["The intake listed for Thu 19 Nov wasn't booked: Sam was away. To rebook."],
    }, {
      date: "Wed 11 Nov", title: "Slack update", who: "Sam, Jem",
      decided: ["Budgets and invoicing intake booked for Thu 19 Nov, 10:30 Munich time (8:30pm Sydney). Sam suggested Ed and Allyssa join this one, as the rate card sits with them."],
    }, {
      date: "Thu 5 Nov", title: "Slack update", who: "Sam",
      heard: ["Australia runs everything through Xero. Munich banks with Qonto and uses DATEV for reconciliation, so this job needs a Munich and an Australian version."],
      open: ["Sam needs to find a time for this intake. He's out from Wed 11 Nov and back the week after."],
    }, KICKOFF],
    docs: [],
  },
  {
    id: "tasks", n: 5, name: "Task management and client hygiene", short: "Tasks and hygiene",
    owner: "Nicky now, then the new Group Account Director", with: "Sam and Will (EU)",
    tools: "Slack client channels, monday.com for Zambrero, Sam's R&R docs",
    done_looks_like: "Claude reads email, Slack, Drive and Granola and puts each person's tasks into their daily briefing. No manual board updates.",
    tldr: "Tasks live in people's heads, Slack threads and the odd board, and client hygiene slips when nobody is watching. This job has Claude read email, Slack, Drive and Granola and put each person's tasks into their daily briefing, so nobody updates a board by hand. It starts with an intake with Nicky and Sam on where a task should live.",
    quick: "Not started: Sam is away until 9 Dec and the owner is changing. Dates: Munich intake with Sam by Fri 18 Dec, Australia with the new Group Account Director in January, live by end of March, with Fergus's WIP and follow-up standards folded in.",
    stage: -1,
    now: "Not started. Sam was away and the owner is changing: Nicky finishes 24 Nov and the new Group Account Director starts in December. Munich goes first with Sam and Will (intake by Fri 18 Dec); Australia starts with the new GAD in January. Live by end of March. Confirmed on Wed 2 Dec as the fifth job: project management is the bigger outcome the Big 5 feed, not a sixth job.",
    next: { what: "Book the Munich intake: Jem has sent Sam a booking link", who: "Sam", when: "after Sam is back on 9 Dec, intake by Fri 18 Dec" },
    todos: [
      { id: "tasks-1", stage: 0, task: "Book the intake call (booking link sent to Sam, Mon 30 Nov)", who: "Sam, Jem", when: "to confirm" },
      { id: "tasks-2", stage: 0, task: "Decide where a task lives: personal to-do or client board", who: "Nicky, Sam", when: "to confirm" },
      { id: "tasks-3", stage: 0, task: "Hold the Munich intake", who: "Sam, Will, Jem", when: "by Fri 18 Dec" },
      { id: "tasks-4", stage: 0, task: "Australia intake with the new Group Account Director", who: "Jem, new GAD", when: "January" },
      { id: "tasks-5", stage: 4, task: "Task management and client hygiene live", who: "to confirm", when: "end of March" },
    ],
    notes: [MINUTES_DEC3, DATES_DEC2, CONNECT_DEC2, LEADERSHIP_PREREAD, WEEKLY_UPDATE, DEADLINES_REPLY, PROGRESS_CHECK, {
      date: "Thu 19 Nov", title: "Slack update", who: "Stef",
      heard: ["Stef has set Claude up to run her post-WIP steps on its own once a client WIP wraps: a client follow-up email with tasks split into ours and theirs, an internal WIP summary with actions posted to the client's Slack channel, and an update to the WIP tracker (that last one still being tested)."],
      open: ["Whether Stef's setup is the starting point for the WIP and follow-up part of this job."],
    }, {
      date: "Wed 18 Nov", title: "Update", who: "Jem",
      heard: ["No intake was booked while Sam was away. Munich first with Sam and Will; Australia in the new GAD's first week in December."],
    }, {
      date: "Wed 11 Nov", title: "Slack update", who: "Sam, Jem",
      heard: ["Sam offered Fri 20 Nov at 10:00 Munich for this intake."],
      decided: ["Fri 20 is Jem's day off, so he asked for Thu 19 Nov at 13:15 Munich instead."],
      open: ["Sam to confirm."],
    }, {
      date: "Thu 5 Nov", title: "From the reporting intake", who: "Fergus, Jem",
      heard: ["Fergus wants the next conversation to cover standardising the operational documents around account management: WIP documents, follow-up emails, project timelines. Granola should already help with follow-up notes."],
      open: ["Whether this sits inside job 5 or gets its own session with Fergus."],
    }, KICKOFF],
    docs: [],
  },
];

export const big5Job = (id: string) => BIG5.find((j) => j.id === id);
