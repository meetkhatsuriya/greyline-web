/**
 * Drawn preview of the Client Onboarding System as a guided journey:
 * stage stepper, client journey timeline, intake progress, missing
 * assets checklist, kickoff calendar, access tracker and welcome
 * pack modules. Greyline monochrome only. All figures are labelled
 * demo data: 8 clients, 6 active, 64 checklist items, 14 missing
 * client items, 8 overdue, 6 missing intake, 4 missing access.
 * This is a preview mockup, not a screenshot and not real clients.
 */

const label = "font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]";
const panel = "border border-[#262626] bg-[#141414] p-3.5 sm:p-4";

const stages = ["Intake", "Assets", "Access", "Kickoff", "Milestones"];

const journey = [
  { client: "Demo Client A", stage: "Milestones", step: 5, note: "First milestone review booked", state: "Ahead" },
  { client: "Demo Client B", stage: "Kickoff", step: 4, note: "Kickoff call this week", state: "On path" },
  { client: "Demo Client C", stage: "Access", step: 3, note: "Waiting on account invites", state: "Waiting" },
  { client: "Demo Client D", stage: "Assets", step: 2, note: "Brand files still missing", state: "Waiting" },
  { client: "Demo Client E", stage: "Intake", step: 1, note: "Intake form half complete", state: "Started" },
  { client: "Demo Client F", stage: "Assets", step: 2, note: "Assets received, checking files", state: "On path" },
];

const intake = [
  { client: "Demo Client E", width: "50%", note: "Goals and audience done" },
  { client: "Demo Client D", width: "75%", note: "Budget section left" },
  { client: "Demo Client B", width: "100%", note: "Complete and reviewed" },
];

const missingAssets = [
  { item: "Logo files, vector format", owner: "Client D", done: false },
  { item: "Brand guidelines PDF", owner: "Client D", done: false },
  { item: "Product photos, first set", owner: "Client F", done: true },
  { item: "Website copy approvals", owner: "Client C", done: false },
  { item: "Legal entity details", owner: "Client E", done: true },
];

/* Kickoff calendar, demo shape: 1 = kickoff, 2 = milestone, 0 = empty. */
const calendar = [
  0, 1, 0, 0, 2, 0, 0,
  0, 0, 1, 0, 0, 2, 0,
  2, 0, 0, 1, 0, 0, 0,
  0, 0, 2, 0, 1, 0, 0,
];

const access = [
  { tool: "Website admin", status: "Invite received", ready: true },
  { tool: "Ad account", status: "Invite pending", ready: false },
  { tool: "Analytics", status: "Invite received", ready: true },
  { tool: "CRM workspace", status: "Not requested yet", ready: false },
];

const welcomePack = [
  { module: "01", title: "Welcome and team", note: "Who does what, reply times" },
  { module: "02", title: "How we work", note: "Approvals, revisions, meetings" },
  { module: "03", title: "Your first 30 days", note: "Milestones and check-ins" },
  { module: "04", title: "Files and access", note: "Where everything lives" },
];

function Stepper({ compact = false }: { compact?: boolean }) {
  return (
    <ol className="relative grid grid-cols-5">
      <span aria-hidden className="absolute left-[10%] right-[10%] top-3 border-t border-dashed border-[#5a5a5a]" />
      {stages.map((stage, i) => (
        <li key={stage} className="relative min-w-0 px-0 text-center">
          <span
            className={`relative z-10 mx-auto flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[0.6rem] ${
              i < 2
                ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]"
                : i === 2
                  ? "border-[#fefefe] bg-[#0f0f0f] text-[#fefefe]"
                  : "border-[#262626] bg-[#141414] text-[#8a8a8a]"
            }`}
          >
            {i + 1}
          </span>
          <span
            className={`mt-1.5 block truncate font-mono text-[0.6rem] uppercase tracking-normal ${
              i === 2 ? "text-[#fefefe]" : "text-[#8a8a8a]"
            }`}
          >
            {stage}
          </span>
          {!compact && (
            <span className="mt-0.5 block font-mono text-[0.6rem] uppercase tracking-[0.04em] text-[#5a5a5a]">
              {i < 2 ? "Done" : i === 2 ? "You are here" : "Next"}
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export function ClientOnboardingCover() {
  return (
    <div aria-hidden className="flex h-full flex-col overflow-hidden bg-[#0f0f0f] text-[#fefefe]">
      <div className="flex items-center gap-2 border-b border-[#262626] pb-2.5">
        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#fefefe] font-mono text-[0.6rem]">
          1
        </span>
        <span className="truncate font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#c2c2c2]">
          Onboarding journey
        </span>
        <span className="ml-auto shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
          Preview
        </span>
      </div>
      <p className="font-display mt-3 text-xl leading-none">Signed to started, guided.</p>
      <p className="mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
        8 clients · 6 active · 14 missing items · Demo
      </p>
      <div className="mt-4">
        <Stepper compact />
      </div>
      <ul className="mt-4 space-y-1.5">
        {missingAssets.slice(0, 3).map((row) => (
          <li
            key={row.item}
            className="flex items-center gap-2.5 border border-[#262626] bg-[#141414] px-2.5 py-2"
          >
            <span
              className={`flex h-4 w-4 shrink-0 items-center justify-center border font-mono text-[0.6rem] ${
                row.done ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]" : "border-[#5a5a5a] text-transparent"
              }`}
            >
              ✓
            </span>
            <span className="min-w-0 truncate text-[0.72rem] text-[#c2c2c2]">{row.item}</span>
          </li>
        ))}
      </ul>
      <p className="mt-auto pt-3 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
        Intake · Assets · Access · Kickoff · Milestones
      </p>
    </div>
  );
}

export default function ClientOnboardingPreview() {
  return (
    <figure className="w-full max-w-full overflow-hidden border border-[#262626] bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div aria-hidden>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 border-b border-[#262626] bg-[#141414] px-3.5 py-2.5 sm:px-4">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#fefefe]" />
            <span className="h-2 w-2 rounded-full bg-[#8a8a8a]" />
            <span className="h-2 w-2 rounded-full bg-[#5a5a5a]" />
          </span>
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#c2c2c2]">
            Client Onboarding · Journey
          </span>
          <span className="ml-auto shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#c2c2c2]">
            Preview · Demo data
          </span>
        </div>

        <div className="min-w-0 p-3.5 sm:p-5">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="font-display text-2xl leading-none sm:text-3xl">Signed to started.</p>
              <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
                Every new client follows the same path
              </p>
            </div>
            <span className="border border-[#262626] bg-[#141414] px-2.5 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
              8 overdue items to chase
            </span>
          </div>

          {/* Journey path: stage stepper */}
          <div className={`${panel} mt-4`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className={label}>The journey · Five stages</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                8 clients · 6 active · Demo
              </p>
            </div>
            <div className="mt-4">
              <Stepper />
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2 border-t border-[#262626] pt-3.5 min-[560px]:grid-cols-4">
              {[
                { value: "64", name: "Checklist items" },
                { value: "14", name: "Missing client items" },
                { value: "6", name: "Missing intake" },
                { value: "4", name: "Missing access" },
              ].map((item) => (
                <li key={item.name} className="min-w-0">
                  <span className="font-display block text-xl leading-none [font-variant-numeric:lining-nums]">
                    {item.value}
                  </span>
                  <span className="mt-1 block font-mono text-[0.6rem] uppercase leading-tight tracking-[0.06em] text-[#8a8a8a]">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-2.5 grid gap-2.5 min-[560px]:grid-cols-[1.05fr_0.95fr]">
            {/* Client journey timeline */}
            <div className={panel}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className={label}>Client journey timeline</p>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                  6 active
                </p>
              </div>
              <ol className="relative mt-4 space-y-4 border-l border-dashed border-[#5a5a5a] pl-5">
                {journey.map((row) => (
                  <li key={row.client} className="relative min-w-0">
                    <span
                      className={`absolute -left-[27px] top-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border ${
                        row.state === "Waiting"
                          ? "border-[#8a8a8a] bg-[#0f0f0f]"
                          : "border-[#fefefe] bg-[#fefefe]"
                      }`}
                    />
                    <p className="flex flex-wrap items-baseline gap-x-2">
                      <span className="text-[0.8rem] leading-tight text-[#fefefe]">{row.client}</span>
                      <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                        Stage {row.step} · {row.stage}
                      </span>
                      <span className="ml-auto shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#c2c2c2]">
                        {row.state}
                      </span>
                    </p>
                    <p className="mt-1 text-[0.7rem] leading-snug text-[#8a8a8a]">{row.note}</p>
                    <span className="mt-2 flex gap-1" role="presentation">
                      {stages.map((stage, i) => (
                        <span
                          key={stage}
                          className={`h-1 flex-1 ${i < row.step ? "bg-[#fefefe]" : "bg-[#262626]"}`}
                        />
                      ))}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="min-w-0 space-y-2.5">
              {/* Intake progress */}
              <div className={panel}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className={label}>Intake form progress</p>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                    6 missing · Demo
                  </p>
                </div>
                <ul className="mt-3.5 space-y-3.5">
                  {intake.map((row) => (
                    <li key={row.client}>
                      <p className="flex items-baseline justify-between gap-3 text-[0.74rem]">
                        <span className="min-w-0 truncate text-[#fefefe]">{row.client}</span>
                        <span className="shrink-0 font-mono text-[0.65rem] text-[#c2c2c2]">{row.width}</span>
                      </p>
                      <div className="mt-1.5 h-1.5 bg-[#262626]" role="presentation">
                        <div className="h-full bg-[#fefefe]" style={{ width: row.width }} />
                      </div>
                      <p className="mt-1 text-[0.68rem] text-[#8a8a8a]">{row.note}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Missing assets checklist */}
              <div className={panel}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className={label}>Missing assets checklist</p>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                    Part of 14 missing
                  </p>
                </div>
                <ul className="mt-3 space-y-2.5">
                  {missingAssets.map((row) => (
                    <li key={row.item} className="flex items-center gap-2.5">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center border font-mono text-[0.6rem] ${
                          row.done
                            ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]"
                            : "border-[#5a5a5a] text-transparent"
                        }`}
                      >
                        ✓
                      </span>
                      <span
                        className={`min-w-0 flex-1 truncate text-[0.74rem] ${
                          row.done ? "text-[#8a8a8a] line-through" : "text-[#c2c2c2]"
                        }`}
                      >
                        {row.item}
                      </span>
                      <span className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
                        {row.owner}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 border-t border-[#262626] pt-2.5 text-[0.7rem] leading-snug text-[#8a8a8a]">
                  Missing split: 6 intake, 4 access, 4 assets. Total 14 client items, 8 overdue.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-2.5 grid gap-2.5 min-[560px]:grid-cols-2">
            {/* Kickoff calendar */}
            <div className={panel}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className={label}>Kickoff calendar</p>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                  Next 4 weeks · Demo
                </p>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-1">
                {["M", "T", "W", "T", "F", "S", "S"].map((day, i) => (
                  <span
                    key={i}
                    className="pb-1 text-center font-mono text-[0.6rem] uppercase text-[#8a8a8a]"
                  >
                    {day}
                  </span>
                ))}
                {calendar.map((mark, i) => (
                  <span
                    key={i}
                    className={`flex h-7 items-center justify-center border font-mono text-[0.62rem] ${
                      mark === 1
                        ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]"
                        : mark === 2
                          ? "border-[#5a5a5a] bg-[#262626] text-[#fefefe]"
                          : "border-[#262626] text-[#5a5a5a]"
                    }`}
                  >
                    {mark === 1 ? "K" : mark === 2 ? "M" : i + 1}
                  </span>
                ))}
              </div>
              <p className="mt-3 font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.06em] text-[#8a8a8a]">
                K = kickoff call · M = milestone review
              </p>
            </div>

            {/* Access tracker */}
            <div className={panel}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className={label}>Access tracker</p>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                  4 missing · Demo
                </p>
              </div>
              <ul className="mt-3">
                {access.map((row) => (
                  <li
                    key={row.tool}
                    className="flex items-center gap-2.5 border-t border-[#262626] py-2.5 first:border-t-0 first:pt-0 last:pb-0"
                  >
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${row.ready ? "bg-[#fefefe]" : "bg-[#5a5a5a]"}`}
                    />
                    <span className="min-w-0 flex-1 truncate text-[0.76rem] text-[#fefefe]">{row.tool}</span>
                    <span className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
                      {row.status}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border border-[#262626] bg-[#0f0f0f] px-3 py-2.5 text-[0.72rem] leading-relaxed text-[#c2c2c2]">
                Access by invite only. No passwords stored, ever. Track who granted what, and when.
              </p>
            </div>
          </div>

          {/* Welcome pack */}
          <div className={`${panel} mt-2.5`}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className={label}>Welcome pack modules</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                Sent at Intake · Demo
              </p>
            </div>
            <ul className="mt-3 grid grid-cols-2 gap-2 min-[560px]:grid-cols-4">
              {welcomePack.map((item) => (
                <li key={item.module} className="min-w-0 border border-[#262626] bg-[#0f0f0f] p-3">
                  <span className="font-display block text-lg leading-none text-[#8a8a8a]">{item.module}</span>
                  <span className="mt-2 block text-[0.76rem] leading-snug text-[#fefefe]">{item.title}</span>
                  <span className="mt-1 block text-[0.68rem] leading-snug text-[#8a8a8a]">{item.note}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
            Preview mockup · Demo data only · Not a screenshot
          </p>
        </div>
      </div>
      <figcaption className="sr-only">
        Preview mockup of the Client Onboarding System journey with labelled demo figures:
        8 clients, 6 active, 64 checklist items, 14 missing client items, 8 overdue,
        6 missing intake and 4 missing access. It shows a five stage stepper from Intake to
        Milestones, a client journey timeline, intake form progress bars, a missing assets
        checklist, a kickoff calendar, an access tracker that stores no passwords, and welcome
        pack modules.
      </figcaption>
    </figure>
  );
}
