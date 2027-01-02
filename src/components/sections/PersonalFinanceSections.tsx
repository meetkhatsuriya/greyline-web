import Reveal from "@/components/motion/Reveal";
import SectionLabel from "@/components/ui/SectionLabel";

/**
 * Rich product sections for the flagship Personal Finance Management
 * System template. Honest by design: built in Notion, in visual QA,
 * labelled demo figures,
 * no live exchange-rate or bank-sync claims.
 */

const modules = [
  ["Graph Dashboard", "Expense donut with live total, net total callout, monthly cards gallery and quick actions across 22 dashboard views with 18 chart views."],
  ["Transactions", "One central ledger for income, expenses, transfers, refunds, debt repayments and investment contributions."],
  ["Accounts", "Cash, bank, savings, credit cards, wallets and investment accounts, each with its own currency and balance."],
  ["Categories", "Structured income and expense categories you can rename or extend, with monthly totals per category."],
  ["Budgets", "Monthly limit, actual spending, remaining amount and percentage used, with overspending views."],
  ["Savings Goals", "Target, saved, remaining and progress bars for emergency fund, travel, purchases and more."],
  ["Debts & Loans", "Original amount, outstanding balance, interest rate, due date and monthly payment tracking."],
  ["Recurring Payments", "Subscriptions and repeat bills with next payment dates and monthly and annual totals."],
  ["Monthly Review & Analytics", "Monthly dashboard cards plus an Analytics page with 13 grey charts for income, spending, savings and budget performance."],
  ["Investments", "Optional module for assets, quantity, purchase price, manual valuation and profit or loss."],
  ["Currency Settings", "USD reporting by default, with AED, EUR, GBP and INR supported and room to add your own currencies."],
  ["Help & Onboarding", "Start-here guide, first-transaction walkthrough, chart explanations and a separated demo workspace."],
];

const charts = [
  "Expense donut with live total and net total callout",
  "Monthly dashboard cards gallery",
  "Income versus expenses stacked columns",
  "Savings trend line beside the stacked columns",
  "Budget actual bar chart and budget versus actual table",
  "Income and expenses tables side by side",
  "Analytics page with 13 grey charts",
  "Goals, recurring, accounts, debt and investments views",
];

export default function PersonalFinanceSections() {
  return (
    <>
      <section className="border-y border-line bg-bone py-20 md:py-28" aria-label="Finance system modules">
        <div className="container-x">
          <SectionLabel index="01">The system</SectionLabel>
          <Reveal as="h2" className="font-display mt-8 max-w-[900px] text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] leading-[1.1]">
            A finance app,
            <br />
            <span className="italic text-ash">built inside Notion.</span>
          </Reveal>
          <Reveal as="p" className="mono-note mt-8 max-w-2xl">
            Twelve connected modules share one transaction ledger, so you enter each payment once and
            the graph dashboard, budgets, goals and Analytics update from the same records. Transfers between
            your own accounts never inflate income, and refunds reduce expenses instead of pretending
            to be earnings.
          </Reveal>
          <ul className="mt-14 grid gap-px border border-line bg-line sm:grid-cols-2 xl:grid-cols-3">
            {modules.map(([title, body], i) => (
              <Reveal as="li" key={title} delay={(i % 3) * 0.05} className="bg-paper p-7">
                <p className="font-mono text-xs text-stone">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-display mt-4 text-2xl leading-snug">{title}</h3>
                <p className="mono-note mt-3">{body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper py-20 md:py-28" aria-label="Multi-currency and analytics">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <SectionLabel index="02">Multi-currency</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] leading-[1.1]">
              Spend in any currency.
              <br />
              <span className="italic text-ash">Report in dollars.</span>
            </Reveal>
            <Reveal as="p" className="mono-note mt-8 max-w-xl">
              Every transaction keeps its original amount, original currency and the exchange rate used
              that day. Dashboards and reports total in your reporting currency, USD by default, and
              history never silently changes when rates move.
            </Reveal>
            <Reveal className="mt-10 max-w-full overflow-x-auto border border-line">
              <table className="w-full min-w-[520px] text-left text-sm">
                <caption className="sr-only">Example multi-currency transactions converted to USD reporting</caption>
                <thead>
                  <tr className="border-b border-line bg-bone font-mono text-[0.65rem] uppercase tracking-[0.12em] text-stone">
                    <th scope="col" className="px-5 py-4 font-medium">You paid</th>
                    <th scope="col" className="px-5 py-4 font-medium">Stored rate</th>
                    <th scope="col" className="px-5 py-4 font-medium">Reporting amount</th>
                  </tr>
                </thead>
                <tbody className="text-ash">
                  <tr className="border-b border-line">
                    <td className="px-5 py-4">AED 367.25 · Software</td>
                    <td className="px-5 py-4 font-mono">1 AED = $0.2723</td>
                    <td className="px-5 py-4 font-mono text-ink">$100.00</td>
                  </tr>
                  <tr className="border-b border-line">
                    <td className="px-5 py-4">INR 10,000 · Family support</td>
                    <td className="px-5 py-4 font-mono">1 INR = $0.0120</td>
                    <td className="px-5 py-4 font-mono text-ink">$120.00</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4">GBP 50 · Course</td>
                    <td className="px-5 py-4 font-mono">1 GBP = $1.36</td>
                    <td className="px-5 py-4 font-mono text-ink">$68.00</td>
                  </tr>
                </tbody>
              </table>
            </Reveal>
            <p className="mono-note mt-4 max-w-xl">
              Example rates only. Rates are editable per transaction; Notion formulas cannot fetch live
              exchange rates, so the template stores the rate you used instead of pretending to.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <SectionLabel index="03">Graphs & analytics</SectionLabel>
            <Reveal as="h2" className="font-display mt-8 text-[clamp(2.2rem,1.5rem+2.6vw,3.8rem)] leading-[1.1]">
              See where it went.
              <br />
              <span className="italic text-ash">Decide what changes.</span>
            </Reveal>
            <ol className="mt-10 border-t border-line">
              {charts.map((chart, i) => (
                <Reveal as="li" key={chart} delay={i * 0.04} className="flex items-baseline gap-6 border-b border-line py-5">
                  <span className="font-mono text-xs text-stone">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-[clamp(1.15rem,1rem+0.7vw,1.6rem)] leading-snug">{chart}</span>
                </Reveal>
              ))}
            </ol>
            <p className="mono-note mt-6 max-w-xl">
              Built with native Notion chart views, progress bars and filtered views wherever Notion
              supports them, with clearly explained alternatives where it does not. Every chart reads
              from your real records; demo data lives in a separated sample workspace.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
