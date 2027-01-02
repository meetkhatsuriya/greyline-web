/**
 * Bespoke preview for template 06, Content Calendar plus AI Prompts.
 * Motif: a publishing newsroom. A newspaper masthead and double rule
 * open the panel, then an editorial week grid, channel columns, AI
 * prompt library cards showing their structure, an approval queue and
 * a performance sparkline.
 * Greyline monochrome only. All figures are labelled demo data:
 * 10 content items, 12 prompts, 2 overdue drafts, 1 approval waiting,
 * 9.7 percent engagement rate, 20,000 reach and 1,966 engagements.
 * This is a drawn preview, not a screenshot.
 */

const label =
  "font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]";
const panel = "border border-[#262626] bg-[#141414] p-4";

type Chip = { channel: string; format: string; state: "live" | "ready" | "draft" | "late" };

/** Two rows per day: morning slot, then afternoon slot. Ten items in total. */
const week: { day: string; date: string; slots: (Chip | null)[] }[] = [
  {
    day: "Mon",
    date: "05",
    slots: [
      { channel: "IG", format: "Reel", state: "live" },
      { channel: "LI", format: "Post", state: "ready" },
    ],
  },
  {
    day: "Tue",
    date: "06",
    slots: [{ channel: "Blog", format: "Guide", state: "draft" }, null],
  },
  {
    day: "Wed",
    date: "07",
    slots: [
      { channel: "IG", format: "Carousel", state: "ready" },
      { channel: "Email", format: "Letter", state: "draft" },
    ],
  },
  {
    day: "Thu",
    date: "08",
    slots: [{ channel: "LI", format: "Story", state: "late" }, null],
  },
  {
    day: "Fri",
    date: "09",
    slots: [
      { channel: "IG", format: "Reel", state: "draft" },
      { channel: "Blog", format: "Tips", state: "ready" },
    ],
  },
  {
    day: "Sat",
    date: "10",
    slots: [null, { channel: "IG", format: "Story", state: "ready" }],
  },
  {
    day: "Sun",
    date: "11",
    slots: [{ channel: "Email", format: "Digest", state: "late" }, null],
  },
];

function chipClasses(state: Chip["state"]) {
  if (state === "live") return "bg-[#fefefe] text-[#0f0f0f]";
  if (state === "ready") return "bg-[#3a3a3a] text-[#fefefe]";
  if (state === "late") return "border border-dashed border-[#fefefe] text-[#fefefe]";
  return "border border-[#3a3a3a] text-[#c2c2c2]";
}

const channels: {
  name: string;
  mark: string;
  cards: { title: string; status: string; late?: boolean }[];
}[] = [
  {
    name: "Instagram",
    mark: "IG",
    cards: [
      { title: "Studio tour Reel", status: "Published" },
      { title: "Before and after", status: "Scheduled" },
      { title: "Client tip Reel", status: "Draft" },
      { title: "Weekend Story", status: "Scheduled" },
    ],
  },
  {
    name: "LinkedIn",
    mark: "LI",
    cards: [
      { title: "Founder lesson", status: "Scheduled" },
      { title: "Project story", status: "Overdue", late: true },
    ],
  },
  {
    name: "Blog",
    mark: "BL",
    cards: [
      { title: "Planning guide", status: "Draft" },
      { title: "Five quick tips", status: "Scheduled" },
    ],
  },
  {
    name: "Email",
    mark: "EM",
    cards: [
      { title: "Weekly letter", status: "In review" },
      { title: "Sunday digest", status: "Overdue", late: true },
    ],
  },
];

const prompts = [
  {
    name: "Hook writer",
    use: "Reels and short posts",
    rows: [
      { part: "Role", text: "Act as a short form editor" },
      { part: "Input", text: "Topic, audience, one proof point" },
      { part: "Output", text: "Five hooks, under 12 words each" },
      { part: "Check", text: "No claim the post cannot back up" },
    ],
  },
  {
    name: "Repurpose one post",
    use: "Blog to social and email",
    rows: [
      { part: "Role", text: "Act as a channel editor" },
      { part: "Input", text: "Finished article and channel list" },
      { part: "Output", text: "One caption, one post, one intro" },
      { part: "Check", text: "Same facts, tone kept per channel" },
    ],
  },
];

const approvalQueue = [
  { item: "Weekly letter · Email", state: "Waiting approval", waiting: true },
  { item: "Project story · LinkedIn", state: "Draft overdue", waiting: false },
  { item: "Sunday digest · Email", state: "Draft overdue", waiting: false },
];

const ticker = [
  "10 content items",
  "12 prompts",
  "2 overdue drafts",
  "1 approval waiting",
  "Demo week",
];

export default function ContentCalendarPreview() {
  return (
    <figure className="w-full max-w-full overflow-hidden border border-[#262626] bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      {/* Newspaper masthead */}
      <div aria-hidden className="bg-[#141414] px-4 pt-4 sm:px-5">
        <div className="flex items-center justify-between gap-3 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          <span>Vol. 06 · Weekly edition</span>
          <span className="shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 tracking-[0.12em] text-[#c2c2c2]">
            Preview · Demo data
          </span>
        </div>
        <p className="font-display mt-2 text-center text-3xl leading-none sm:text-4xl">
          The Publishing Desk
        </p>
        <p className="mt-2 text-center font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[#8a8a8a]">
          Content Calendar plus AI Prompts · Plan, draft, approve, publish
        </p>
        {/* Double rule, the newsroom signature */}
        <div className="mt-3 border-t-2 border-[#fefefe]" />
        <div className="mt-[3px] border-t border-[#3a3a3a]" />
        {/* News ticker strip */}
        <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2.5 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
          {ticker.map((item, i) => (
            <li key={item} className="flex items-center gap-3">
              {i > 0 && <span className="text-[#3a3a3a]">◆</span>}
              <span className={i === 2 || i === 3 ? "text-[#fefefe]" : undefined}>{item}</span>
            </li>
          ))}
        </ul>
        <div className="border-t border-[#262626]" />
      </div>

      <div aria-hidden className="p-4 sm:p-5">
        {/* Editorial week grid */}
        <section>
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className={label}>Editorial calendar · This week</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
              10 items across 4 channels
            </p>
          </div>
          <div className="mt-3 grid grid-cols-7 border border-[#262626] bg-[#141414]">
            {week.map((day, i) => (
              <div
                key={day.day}
                className={`min-w-0 ${i > 0 ? "border-l border-[#262626]" : ""} ${
                  i === 0 ? "bg-[#1a1a1a]" : ""
                }`}
              >
                <p className="border-b border-[#262626] px-1 py-2 text-center">
                  <span className="block font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                    {day.day}
                  </span>
                  <span className="font-display block text-sm leading-tight [font-variant-numeric:lining-nums]">
                    {day.date}
                  </span>
                </p>
                <div className="space-y-1.5 p-1 sm:p-1.5">
                  {day.slots.map((chip, slot) =>
                    chip ? (
                      <p
                        key={slot}
                        className={`px-1 py-1.5 text-center ${chipClasses(chip.state)}`}
                      >
                        <span className="block truncate font-mono text-[0.6rem] font-bold uppercase tracking-[0.04em]">
                          {chip.channel}
                        </span>
                        <span className="block truncate text-[0.6rem] leading-tight">
                          {chip.format}
                        </span>
                      </p>
                    ) : (
                      <p
                        key={slot}
                        className="flex min-h-[2.35rem] items-center justify-center border border-dotted border-[#262626] font-mono text-[0.6rem] text-[#3a3a3a]"
                      >
                        ·
                      </p>
                    ),
                  )}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 bg-[#fefefe]" /> Published
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 bg-[#3a3a3a]" /> Scheduled
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 border border-[#3a3a3a]" /> Draft
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 border border-dashed border-[#fefefe]" /> Overdue
            </span>
          </p>
        </section>

        {/* Channel columns */}
        <section className="mt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className={label}>Channels · What is queued where</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#fefefe]">
              2 drafts overdue
            </p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {channels.map((channel) => (
              <div key={channel.name} className="min-w-0 border border-[#262626] bg-[#141414]">
                <p className="flex items-center gap-2 border-b-2 border-[#fefefe] px-2.5 py-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#fefefe] font-mono text-[0.6rem] font-bold">
                    {channel.mark}
                  </span>
                  <span className="min-w-0 truncate text-[0.72rem] font-semibold uppercase tracking-[0.04em]">
                    {channel.name}
                  </span>
                  <span className="ml-auto font-mono text-[0.6rem] text-[#8a8a8a]">
                    {channel.cards.length}
                  </span>
                </p>
                <ul className="space-y-2 p-2.5">
                  {channel.cards.map((card) => (
                    <li
                      key={card.title}
                      className={`border bg-[#0f0f0f] p-2 ${
                        card.late ? "border-dashed border-[#8a8a8a]" : "border-[#262626]"
                      }`}
                    >
                      <p className="text-[0.7rem] font-medium leading-snug text-[#fefefe]">
                        {card.title}
                      </p>
                      <p
                        className={`mt-1.5 inline-block px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.06em] ${
                          card.late
                            ? "bg-[#fefefe] text-[#0f0f0f]"
                            : card.status === "Published"
                              ? "bg-[#3a3a3a] text-[#fefefe]"
                              : "border border-[#3a3a3a] text-[#c2c2c2]"
                        }`}
                      >
                        {card.status}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* AI prompt library */}
        <section className="mt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <p className={label}>AI prompt library</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
              12 prompts · Same structure every time
            </p>
          </div>
          <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
            {prompts.map((prompt) => (
              <article key={prompt.name} className="min-w-0 border border-[#3a3a3a] bg-[#141414]">
                <header className="flex items-baseline justify-between gap-2 border-b border-[#262626] px-3.5 py-2.5">
                  <h3 className="font-display min-w-0 truncate text-base leading-tight">
                    {prompt.name}
                  </h3>
                  <span className="shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                    Prompt
                  </span>
                </header>
                <p className="px-3.5 pt-2 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                  For: {prompt.use}
                </p>
                <dl className="px-3.5 pb-3 pt-1">
                  {prompt.rows.map((row, i) => (
                    <div
                      key={row.part}
                      className="flex items-baseline gap-2.5 border-b border-dotted border-[#262626] py-1.5 last:border-0"
                    >
                      <dt className="flex w-[3.4rem] shrink-0 items-center gap-1.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#fefefe]">
                        <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full border border-[#8a8a8a] text-[0.6rem] leading-none text-[#c2c2c2]">
                          {i + 1}
                        </span>
                        {row.part}
                      </dt>
                      <dd className="min-w-0 text-[0.7rem] leading-snug text-[#c2c2c2]">
                        {row.text}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-2 text-[0.68rem] leading-relaxed text-[#8a8a8a]">
            Role, Input, Output, Check. The Check line is the editor pass before anything is
            scheduled.
          </p>
        </section>

        {/* Approval queue beside performance */}
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          <section className={panel}>
            <div className="flex items-baseline justify-between gap-2">
              <p className={label}>Approval queue</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#fefefe]">
                1 waiting
              </p>
            </div>
            <ul className="mt-2">
              {approvalQueue.map((entry) => (
                <li
                  key={entry.item}
                  className="flex items-center gap-2.5 border-b border-[#262626] py-2.5 last:border-0 last:pb-0"
                >
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${
                      entry.waiting
                        ? "bg-[#fefefe]"
                        : "border border-dashed border-[#8a8a8a]"
                    }`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[0.72rem] font-medium text-[#fefefe]">
                      {entry.item}
                    </span>
                    <span className="block font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a]">
                      {entry.state}
                    </span>
                  </span>
                  {entry.waiting && (
                    <span className="flex shrink-0 gap-1 font-mono text-[0.6rem] uppercase tracking-[0.06em]">
                      <span className="bg-[#fefefe] px-2 py-1 text-[#0f0f0f]">Approve</span>
                      <span className="border border-[#3a3a3a] px-2 py-1 text-[#c2c2c2]">
                        Edit
                      </span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className={panel}>
            <div className="flex items-baseline justify-between gap-2">
              <p className={label}>Performance · Demo</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                Last 8 posts
              </p>
            </div>
            <div className="mt-3 flex items-end gap-4">
              <p className="shrink-0">
                <span className="font-display block text-3xl leading-none [font-variant-numeric:lining-nums]">
                  9.7%
                </span>
                <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                  Engagement rate
                </span>
              </p>
              <svg
                viewBox="0 0 160 56"
                className="h-14 min-w-0 flex-1"
                preserveAspectRatio="none"
                role="presentation"
              >
                {[14, 28, 42].map((y) => (
                  <line key={y} x1="0" y1={y} x2="160" y2={y} stroke="#262626" strokeWidth="1" />
                ))}
                <polygon
                  points="2,44 24,38 46,42 68,30 90,34 112,22 134,26 158,12 158,56 2,56"
                  fill="#262626"
                  opacity="0.55"
                />
                <polyline
                  points="2,44 24,38 46,42 68,30 90,34 112,22 134,26 158,12"
                  fill="none"
                  stroke="#fefefe"
                  strokeWidth="2.5"
                />
                <circle cx="158" cy="12" r="3.5" fill="#0f0f0f" stroke="#fefefe" strokeWidth="2" />
              </svg>
            </div>
            <p className="mt-3 border-t border-[#262626] pt-2.5 text-[0.72rem] text-[#c2c2c2]">
              Reach <span className="font-medium text-[#fefefe]">20,000</span>
              {"  ·  "}Engagements{" "}
              <span className="font-medium text-[#fefefe]">1,966</span>
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
                {"  "}Demo totals
              </span>
            </p>
          </section>
        </div>

        <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
          Calendar · Channels · Prompts · Approvals · Preview, not a screenshot
        </p>
      </div>

      <figcaption className="sr-only">
        Preview mockup of the Content Calendar plus AI Prompts template as a publishing
        newsroom, with labelled demo figures: 10 content items, 12 prompts, 2 overdue drafts,
        1 approval waiting, 9.7 percent engagement rate, 20,000 reach and 1,966 engagements. It
        shows a newspaper masthead, an editorial week grid with content chips, Instagram,
        LinkedIn, Blog and Email channel columns, two AI prompt cards structured as Role, Input,
        Output and Check, an approval queue and a performance sparkline.
      </figcaption>
    </figure>
  );
}

/** Compact cover: masthead, mini week grid and a prompt structure strip. */
export function ContentCalendarCover() {
  return (
    <div aria-hidden className="flex h-full flex-col overflow-hidden text-[#fefefe]">
      <div className="flex items-center justify-between gap-2 font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">
        <span>Weekly edition</span>
        <span className="shrink-0 rounded-full border border-[#fefefe]/50 px-2 py-0.5 tracking-[0.1em] text-[#c2c2c2]">
          Preview · Demo
        </span>
      </div>
      <p className="font-display mt-1.5 text-center text-xl leading-none sm:text-2xl">
        The Publishing Desk
      </p>
      <div className="mt-2 border-t-2 border-[#fefefe]" />
      <div className="mt-[3px] border-t border-[#3a3a3a]" />

      {/* Mini editorial week */}
      <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-7 border border-[#262626] bg-[#141414]">
        {week.map((day, i) => (
          <div
            key={day.day}
            className={`flex min-w-0 flex-col ${i > 0 ? "border-l border-[#262626]" : ""} ${
              i === 0 ? "bg-[#1a1a1a]" : ""
            }`}
          >
            <p className="border-b border-[#262626] px-0.5 py-1 text-center font-mono text-[0.6rem] uppercase tracking-[0.04em] text-[#8a8a8a]">
              {day.day}
            </p>
            <div className="flex flex-1 flex-col gap-1 p-1">
              {day.slots.map((chip, slot) =>
                chip ? (
                  <p
                    key={slot}
                    className={`flex flex-1 items-center justify-center px-0.5 text-center font-mono text-[0.6rem] font-bold uppercase ${chipClasses(chip.state)}`}
                  >
                    <span className="truncate">{chip.channel}</span>
                  </p>
                ) : (
                  <p
                    key={slot}
                    className="flex flex-1 items-center justify-center border border-dotted border-[#262626] font-mono text-[0.6rem] text-[#3a3a3a]"
                  >
                    ·
                  </p>
                ),
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Prompt structure strip */}
      <div className="mt-2.5 flex shrink-0 items-center gap-1.5">
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
          Prompt
        </span>
        {["Role", "Input", "Output", "Check"].map((part, i) => (
          <span key={part} className="flex items-center gap-1.5">
            {i > 0 && <span className="text-[0.6rem] text-[#8a8a8a]">→</span>}
            <span
              className={`px-1.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.06em] ${
                i === 3
                  ? "bg-[#fefefe] text-[#0f0f0f]"
                  : "border border-[#3a3a3a] text-[#c2c2c2]"
              }`}
            >
              {part}
            </span>
          </span>
        ))}
        <span className="ml-auto hidden shrink-0 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#8a8a8a] min-[420px]:block">
          12 prompts
        </span>
      </div>
      <p className="mt-2 shrink-0 truncate font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#8a8a8a]">
        10 items · 2 overdue drafts · 1 approval waiting · Demo
      </p>
    </div>
  );
}
