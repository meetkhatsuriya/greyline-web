/**
 * Drawn preview of the AI Automation Workflow Library.
 * An automation blueprint, not a KPI dashboard: dotted blueprint
 * grid, a node map from Trigger to AI step to CRM to Human
 * hand-off, tool stack chips, test results, a time and value
 * tracker, and prompt and SOP cards. Greyline monochrome only.
 * All figures are labelled demo data: 8 workflows, 2 ready, tests
 * 10 pass, 2 fail and 4 not tested, readiness 41.75 percent,
 * hours saved 136.83 and net value AED 8,160 from example inputs.
 * This is a preview mockup, not a screenshot. It contains no fake
 * live integrations: tools are documented, a person runs and
 * checks each step, and every workflow ends in a human hand-off.
 */

const label = "font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]";
const blueprint =
  "bg-[#0f0f0f] bg-[radial-gradient(circle,#2e2e2e_1px,transparent_1px)] [background-size:18px_18px]";

const nodes = [
  {
    id: "01",
    mark: "T",
    title: "Trigger",
    body: "New enquiry arrives. Demo trigger, logged by hand.",
    port: "Input",
  },
  {
    id: "02",
    mark: "AI",
    title: "AI step",
    body: "Drafts a reply from the saved prompt. Nothing sends itself.",
    port: "Draft",
  },
  {
    id: "03",
    mark: "CRM",
    title: "CRM update",
    body: "Stage, notes and next action recorded in the tracker.",
    port: "Record",
  },
  {
    id: "04",
    mark: "H",
    title: "Human hand-off",
    body: "A person reviews, edits and sends. Always the last step.",
    port: "Approve",
  },
] as const;

const libraryRows = [
  { code: "WF-01", name: "Enquiry reply draft", state: "Ready · Demo", ready: true },
  { code: "WF-02", name: "Quote follow-up draft", state: "Ready · Demo", ready: true },
  { code: "WF-03", name: "Meeting notes to tasks", state: "In testing · Demo", ready: false },
  { code: "WF-04", name: "Weekly report summary", state: "Draft SOP · Demo", ready: false },
];

const tools = ["ChatGPT · Demo slot", "Notion", "CRM tracker", "Email", "Sheets", "Calendar"];

const sopSteps = [
  "Open the workflow card and copy the saved prompt",
  "Paste the real input, check names and numbers",
  "Save the draft output back to the CRM record",
  "Human hand-off: review, edit, then send yourself",
];

function Arrow() {
  return (
    <span aria-hidden className="flex shrink-0 flex-col items-center justify-center self-center py-1 sm:flex-row sm:py-0">
      <span className="block h-5 w-px bg-[#8a8a8a] sm:hidden" />
      <span className="hidden items-center sm:flex">
        <span className="block h-px w-4 bg-[#8a8a8a] lg:w-6" />
        <span className="block h-0 w-0 border-y-[4px] border-l-[7px] border-y-transparent border-l-[#fefefe]" />
      </span>
      <span className="-mt-1 block h-0 w-0 border-x-[4px] border-t-[7px] border-x-transparent border-t-[#fefefe] sm:hidden" />
    </span>
  );
}

function NodeCard({ node }: { node: (typeof nodes)[number] }) {
  const isHuman = node.id === "04";
  return (
    <div
      className={`relative min-w-0 border p-3 ${
        isHuman ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]" : "border-[#3a3a3a] bg-[#141414] text-[#fefefe]"
      }`}
    >
      <span
        aria-hidden
        className={`absolute -left-[5px] top-1/2 hidden h-2 w-2 -translate-y-1/2 rounded-full border sm:block ${
          isHuman ? "border-[#0f0f0f] bg-[#fefefe]" : "border-[#8a8a8a] bg-[#0f0f0f]"
        }`}
      />
      <span
        aria-hidden
        className={`absolute -right-[5px] top-1/2 hidden h-2 w-2 -translate-y-1/2 rounded-full border sm:block ${
          isHuman ? "border-[#0f0f0f] bg-[#0f0f0f]" : "border-[#fefefe] bg-[#fefefe]"
        }`}
      />
      <div className="flex items-center justify-between gap-2">
        <span
          className={`flex h-8 min-w-8 items-center justify-center rounded-full border px-1 font-mono text-[0.62rem] font-bold tracking-[0.04em] ${
            isHuman ? "border-[#0f0f0f] text-[#0f0f0f]" : "border-[#fefefe] text-[#fefefe]"
          }`}
        >
          {node.mark}
        </span>
        <span className={`font-mono text-[0.6rem] uppercase tracking-[0.1em] ${isHuman ? "text-[#3a3a3a]" : "text-[#8a8a8a]"}`}>
          Node {node.id}
        </span>
      </div>
      <p className="font-display mt-2.5 text-[1.02rem] leading-tight">{node.title}</p>
      <p className={`mt-1.5 text-[0.7rem] leading-relaxed ${isHuman ? "text-[#262626]" : "text-[#c2c2c2]"}`}>
        {node.body}
      </p>
      <p
        className={`mt-2.5 border-t border-dashed pt-2 font-mono text-[0.6rem] uppercase tracking-[0.1em] ${
          isHuman ? "border-[#8a8a8a] text-[#3a3a3a]" : "border-[#262626] text-[#8a8a8a]"
        }`}
      >
        Out: {node.port}
      </p>
    </div>
  );
}

export default function AiWorkflowLibraryPreview() {
  return (
    <figure className="w-full max-w-full overflow-hidden border border-[#262626] bg-[#0f0f0f] text-[#fefefe] shadow-[0_40px_120px_rgba(0,0,0,0.55)]">
      <div className="flex items-center gap-2 border-b border-[#262626] bg-[#141414] px-4 py-2.5">
        <span aria-hidden className="grid shrink-0 grid-cols-2 gap-[3px]">
          <span className="h-[5px] w-[5px] bg-[#fefefe]" />
          <span className="h-[5px] w-[5px] bg-[#5a5a5a]" />
          <span className="h-[5px] w-[5px] bg-[#5a5a5a]" />
          <span className="h-[5px] w-[5px] bg-[#fefefe]" />
        </span>
        <span className="min-w-0 truncate font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[#8a8a8a]">
          Notion · AI Automation Workflow Library
        </span>
        <span className="ml-auto shrink-0 rounded-full border border-[#fefefe]/50 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[#c2c2c2]">
          Preview · Demo data
        </span>
      </div>

      <div aria-hidden className={`min-w-0 p-4 sm:p-5 ${blueprint}`}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <p className={label}>Automation blueprint · Sheet 08 · Demo</p>
            <p className="font-display mt-1.5 text-[1.7rem] leading-none sm:text-3xl">
              Workflows, drawn out.
            </p>
            <p className="mt-2 max-w-md text-[0.78rem] leading-relaxed text-[#c2c2c2]">
              Every automation is a documented blueprint with a prompt, an SOP and a
              test log. A person stays in charge of the final step.
            </p>
          </div>
          <dl className="grid shrink-0 grid-cols-2 gap-px border border-[#262626] bg-[#262626] text-center">
            <div className="bg-[#141414] px-3 py-2">
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">Workflows</dt>
              <dd className="font-display text-lg leading-tight">8 <span className="text-[0.65rem] text-[#8a8a8a]">demo</span></dd>
            </div>
            <div className="bg-[#141414] px-3 py-2">
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">Ready</dt>
              <dd className="font-display text-lg leading-tight">2 <span className="text-[0.65rem] text-[#8a8a8a]">demo</span></dd>
            </div>
            <div className="col-span-2 bg-[#141414] px-3 py-2">
              <dt className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">Readiness · Demo</dt>
              <dd className="font-display text-lg leading-tight">41.75%</dd>
            </div>
          </dl>
        </div>

        {/* Node map */}
        <div className="mt-4 border border-[#3a3a3a] bg-[#0f0f0f]/80 p-3.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className={label}>Workflow node map · WF-01 demo route</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
              Trigger to human hand-off
            </p>
          </div>
          <div className="mt-3 flex flex-col sm:flex-row sm:items-stretch">
            {nodes.map((node, i) => (
              <div key={node.id} className="contents">
                {i > 0 && <Arrow />}
                <div className="min-w-0 flex-1">
                  <NodeCard node={node} />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-dashed border-[#262626] pt-2.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full border border-[#8a8a8a]" /> In port
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#fefefe]" /> Out port
            </span>
            <span className="text-[#c2c2c2]">Human hand-off is stated on every workflow</span>
          </div>
        </div>

        {/* Library rows + tool stack */}
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-5">
          <div className="min-w-0 border border-[#262626] bg-[#141414] p-3.5 sm:col-span-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className={label}>Workflow library · Demo rows</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">2 of 8 ready</p>
            </div>
            <ul className="mt-2 divide-y divide-[#262626]">
              {libraryRows.map((row) => (
                <li key={row.code} className="flex min-w-0 items-center gap-2.5 py-2.5">
                  <span className="shrink-0 border border-[#3a3a3a] px-1.5 py-1 font-mono text-[0.62rem] tracking-[0.04em] text-[#c2c2c2]">
                    {row.code}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[0.78rem] text-[#fefefe]">{row.name}</span>
                  <span
                    className={`shrink-0 rounded-full px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.05em] ${
                      row.ready ? "bg-[#fefefe] text-[#0f0f0f]" : "border border-[#3a3a3a] text-[#c2c2c2]"
                    }`}
                  >
                    {row.state}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0 border border-[#262626] bg-[#141414] p-3.5 sm:col-span-2">
            <p className={label}>Tool stack · Documented slots</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="rounded-full border border-[#3a3a3a] bg-[#0f0f0f] px-2.5 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.05em] text-[#c2c2c2]"
                >
                  {tool}
                </li>
              ))}
            </ul>
            <p className="mt-3 border-t border-dashed border-[#262626] pt-2.5 text-[0.7rem] leading-relaxed text-[#c2c2c2]">
              Honest note: no fake live integrations. Tools are named slots in the SOP.
              You run each step and check the output before anything is sent.
            </p>
          </div>
        </div>

        {/* Tests + value tracker */}
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
          <div className="min-w-0 border border-[#262626] bg-[#141414] p-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <p className={label}>Test results · Demo log</p>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">16 checks</p>
            </div>
            <div className="mt-3 flex h-4 w-full overflow-hidden border border-[#262626]" role="presentation">
              <span className="bg-[#fefefe]" style={{ width: "62.5%" }} />
              <span className="bg-[repeating-linear-gradient(45deg,#8a8a8a_0_4px,#3a3a3a_4px_8px)]" style={{ width: "12.5%" }} />
              <span className="bg-[#262626]" style={{ width: "25%" }} />
            </div>
            <ul className="mt-3 space-y-2 font-mono text-[0.68rem] uppercase tracking-[0.06em]">
              <li className="flex items-center justify-between gap-2 text-[#c2c2c2]">
                <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-[#fefefe]" /> Pass</span>
                <span className="text-[#fefefe]">10</span>
              </li>
              <li className="flex items-center justify-between gap-2 text-[#c2c2c2]">
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 bg-[repeating-linear-gradient(45deg,#8a8a8a_0_2px,#3a3a3a_2px_4px)]" /> Fail, fix logged
                </span>
                <span className="text-[#fefefe]">2</span>
              </li>
              <li className="flex items-center justify-between gap-2 text-[#c2c2c2]">
                <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 bg-[#262626]" /> Not tested yet</span>
                <span className="text-[#fefefe]">4</span>
              </li>
            </ul>
            <p className="mt-3 text-[0.7rem] leading-relaxed text-[#c2c2c2]">
              Readiness reads 41.75 percent in this demo because untested workflows
              do not count as ready.
            </p>
          </div>

          <div className="min-w-0 border border-dashed border-[#3a3a3a] bg-[#141414] p-3.5">
            <p className={label}>Time saved and value tracker</p>
            <dl className="mt-3 space-y-2.5">
              <div className="flex items-baseline justify-between gap-3">
                <dt className="text-[0.75rem] text-[#c2c2c2]">Hours saved</dt>
                <dd className="font-display text-xl leading-none text-[#fefefe]">136.83</dd>
              </div>
              <div className="flex items-baseline justify-between gap-3 border-t border-dashed border-[#262626] pt-2.5">
                <dt className="text-[0.75rem] text-[#c2c2c2]">Net value</dt>
                <dd className="font-display text-xl leading-none text-[#fefefe]">AED 8,160</dd>
              </div>
            </dl>
            <div className="mt-3 flex items-end gap-1.5" role="presentation">
              {[28, 42, 36, 58, 50, 74, 66, 92].map((height, i) => (
                <span key={i} className="flex flex-1 flex-col items-center gap-1.5">
                  <span
                    className={`w-full ${i === 7 ? "bg-[#fefefe]" : "bg-[#3a3a3a]"}`}
                    style={{ height: `${height * 0.55}px` }}
                  />
                  <span className="font-mono text-[0.6rem] uppercase text-[#8a8a8a]">W{i + 1}</span>
                </span>
              ))}
            </div>
            <p className="mt-2.5 font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.08em] text-[#8a8a8a]">
              Example inputs only · Your hours and rate replace these · Demo shape
            </p>
          </div>
        </div>

        {/* Prompt + SOP cards */}
        <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
          <div className="min-w-0 border border-[#262626] bg-[#0a0a0a] p-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <p className={label}>Saved prompt card · Demo</p>
              <span className="shrink-0 border border-[#3a3a3a] px-1.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.06em] text-[#c2c2c2]">
                Copy
              </span>
            </div>
            <div className="mt-3 space-y-1.5 font-mono text-[0.68rem] leading-relaxed text-[#c2c2c2]">
              <p><span className="text-[#8a8a8a]">ROLE</span> Draft a first reply, friendly and short.</p>
              <p><span className="text-[#8a8a8a]">INPUT</span> [paste enquiry] [paste price list]</p>
              <p><span className="text-[#8a8a8a]">RULE</span> Never invent prices, dates or stock.</p>
              <p><span className="text-[#fefefe]">OUTPUT</span> Draft only. Human reviews and sends.</p>
            </div>
          </div>

          <div className="min-w-0 border border-[#262626] bg-[#141414] p-3.5">
            <p className={label}>SOP card · Run it the same way</p>
            <ol className="mt-3 space-y-2.5">
              {sopSteps.map((step, i) => (
                <li key={step} className="flex min-w-0 items-start gap-2.5">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[0.62rem] ${
                      i === sopSteps.length - 1
                        ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]"
                        : "border-[#5a5a5a] text-[#c2c2c2]"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <span className={`text-[0.72rem] leading-snug ${i === sopSteps.length - 1 ? "text-[#fefefe]" : "text-[#c2c2c2]"}`}>
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <p className="mt-3.5 font-mono text-[0.6rem] uppercase leading-relaxed tracking-[0.1em] text-[#8a8a8a]">
          Preview mockup, not a screenshot · Demo data and example inputs · No fake live integrations
        </p>
      </div>
      <figcaption className="sr-only">
        Preview mockup of the AI Automation Workflow Library as an automation blueprint
        with demo figures: 8 workflows, 2 ready, test results of 10 pass, 2 fail and
        4 not tested, readiness 41.75 percent, hours saved 136.83 and net value
        AED 8,160 from example inputs. It shows a workflow node map from Trigger to AI
        step to CRM to Human hand-off, tool stack chips, a test results panel, a time
        saved and value tracker, and prompt and SOP cards. It states honestly that there
        are no fake live integrations and that a human hand-off ends every workflow.
      </figcaption>
    </figure>
  );
}

export function AiWorkflowLibraryCover() {
  return (
    <div aria-hidden className={`flex h-full flex-col overflow-hidden border border-[#262626] text-[#fefefe] ${blueprint}`}>
      <div className="flex min-h-0 flex-1 flex-col p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.12em] text-[#8a8a8a]">08 · Blueprint</p>
            <p className="font-display mt-1 truncate text-xl leading-none">Node by node</p>
          </div>
          <span className="shrink-0 border border-[#3a3a3a] bg-[#141414] px-2 py-1 text-center font-mono text-[0.6rem] uppercase leading-tight tracking-[0.06em] text-[#c2c2c2]">
            2 of 8 ready
            <span className="block text-[#8a8a8a]">Demo</span>
          </span>
        </div>

        <div className="mt-3 flex min-h-0 flex-1 items-stretch">
          {nodes.map((node, i) => (
            <div key={node.id} className="contents">
              {i > 0 && (
                <span className="flex shrink-0 items-center self-center">
                  <span className="block h-px w-2.5 bg-[#8a8a8a]" />
                  <span className="block h-0 w-0 border-y-[3px] border-l-[5px] border-y-transparent border-l-[#fefefe]" />
                </span>
              )}
              <div
                className={`relative flex min-w-0 flex-1 flex-col justify-center border p-2 ${
                  node.id === "04" ? "border-[#fefefe] bg-[#fefefe] text-[#0f0f0f]" : "border-[#3a3a3a] bg-[#141414]"
                }`}
              >
                <span
                  className={`flex h-7 min-w-7 items-center justify-center self-start rounded-full border px-1 font-mono text-[0.6rem] font-bold ${
                    node.id === "04" ? "border-[#0f0f0f]" : "border-[#fefefe]"
                  }`}
                >
                  {node.mark}
                </span>
                <span className="font-display mt-2 block text-[0.82rem] leading-tight">{node.title}</span>
                <span
                  className={`mt-1 block font-mono text-[0.6rem] uppercase leading-tight tracking-[0.05em] ${
                    node.id === "04" ? "text-[#3a3a3a]" : "text-[#8a8a8a]"
                  }`}
                >
                  {node.port}
                </span>
              </div>
            </div>
          ))}
        </div>

        <ul className="mt-3 flex shrink-0 flex-wrap gap-1.5">
          {tools.slice(0, 4).map((tool) => (
            <li
              key={tool}
              className="rounded-full border border-[#3a3a3a] bg-[#141414] px-2 py-1 font-mono text-[0.6rem] uppercase tracking-[0.05em] text-[#c2c2c2]"
            >
              {tool}
            </li>
          ))}
        </ul>
        <p className="mt-2.5 flex shrink-0 flex-wrap justify-between gap-x-3 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[#8a8a8a]">
          <span>Readiness <span className="text-[#fefefe]">41.75%</span> demo</span>
          <span>Preview · Demo data</span>
        </p>
      </div>
    </div>
  );
}
