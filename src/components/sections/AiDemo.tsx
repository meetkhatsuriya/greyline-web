"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, CheckCheck, RotateCcw, User } from "lucide-react";

/**
 * Interactive AI assistant demo. Clearly an example conversation, not a
 * client claim: it shows how an assistant answers, qualifies and hands
 * over to a human with the lead saved to CRM.
 */
type Msg = { from: "visitor" | "assistant" | "system"; text: string };

const scenarios: { id: string; label: string; messages: Msg[] }[] = [
  {
    id: "price",
    label: "Price enquiry",
    messages: [
      { from: "visitor", text: "Hi, how much is a website for my clinic?" },
      { from: "assistant", text: "Hello. I can help with that. Is it a new website, or a redesign of your current one?" },
      { from: "visitor", text: "New. We need online bookings too." },
      { from: "assistant", text: "Perfect. A business website with booking is quoted to your exact pages and integrations, with a fixed price and launch date agreed in writing. Shall I book you a short call so the team can scope it?" },
      { from: "visitor", text: "Yes, tomorrow morning." },
      { from: "assistant", text: "Done. I have saved your details, noted online booking as the key requirement, and passed this to the team to confirm your call." },
      { from: "system", text: "Lead qualified · saved to CRM · human hand-over created" },
    ],
  },
  {
    id: "booking",
    label: "Book a call",
    messages: [
      { from: "visitor", text: "Can someone call me about a Shopify store?" },
      { from: "assistant", text: "Of course. What will you be selling, and roughly how many products?" },
      { from: "visitor", text: "Skincare, about 40 products." },
      { from: "assistant", text: "Thank you. Stores like that typically take 2 to 3 weeks, including payments, shipping and tracking. What time suits you for a call?" },
      { from: "visitor", text: "Today after 4pm." },
      { from: "assistant", text: "Booked in as a request for today after 4pm. The team will confirm shortly, and this conversation is attached to your lead record." },
      { from: "system", text: "Call requested · product count captured · CRM updated" },
    ],
  },
  {
    id: "followup",
    label: "Missed lead",
    messages: [
      { from: "visitor", text: "I filled your form last week and never heard back." },
      { from: "assistant", text: "Sorry about that, and thank you for chasing us. I have found your enquiry and flagged it as urgent." },
      { from: "visitor", text: "We still need help with follow-ups." },
      { from: "assistant", text: "That is exactly what we automate: instant replies, CRM tasks and reminders so no lead waits a week. A person will reply to you today with next steps." },
      { from: "system", text: "Missed lead recovered · priority task created for the team" },
    ],
  },
];

export default function AiDemo() {
  const [scenario, setScenario] = useState(scenarios[0]);
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);
  const [run, setRun] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting) && !started.current) {
          started.current = true;
          setRun((r) => r + 1);
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (run === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setShown(scenario.messages.length);
      setTyping(false);
      return;
    }
    setShown(0);
    setTyping(false);
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 350;
    scenario.messages.forEach((m, i) => {
      if (m.from === "assistant") {
        timers.push(setTimeout(() => setTyping(true), t));
        t += 750;
        timers.push(setTimeout(() => { setTyping(false); setShown(i + 1); }, t));
      } else {
        timers.push(setTimeout(() => setShown(i + 1), t));
      }
      t += m.from === "system" ? 500 : 1050;
    });
    return () => timers.forEach(clearTimeout);
  }, [run, scenario]);

  const pick = (s: (typeof scenarios)[number]) => {
    started.current = true;
    setScenario(s);
    setRun((r) => r + 1);
  };

  return (
    <div ref={ref} className="overflow-hidden rounded-[24px] border border-line bg-bone shadow-[0_36px_80px_-36px_rgba(0,0,0,0.95)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
        <p className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-graphite" aria-hidden>
            <Bot className="h-4 w-4 text-ash" />
          </span>
          <span>
            <span className="block text-sm font-medium text-ink">Greyline assistant</span>
            <span className="block font-mono text-[0.65rem] uppercase tracking-[0.14em] text-stone">Example demo · not a real client chat</span>
          </span>
        </p>
        <button
          type="button"
          onClick={() => pick(scenario)}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.12em] text-ash transition-colors hover:border-stone hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden /> Replay
        </button>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-line px-5 py-4" role="group" aria-label="Choose a demo scenario">
        {scenarios.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={scenario.id === s.id}
            onClick={() => pick(s)}
            className={`inline-flex min-h-11 items-center rounded-full border px-4 py-2 text-sm transition-[color,border-color,background-color] duration-[360ms] ${scenario.id === s.id ? "border-ink bg-ink text-paper" : "border-line text-ash hover:border-stone hover:text-ink"}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="min-h-[380px] space-y-3 px-5 py-6 sm:min-h-[420px]" role="log" aria-label={`Example AI assistant conversation: ${scenario.label}`}>
        {scenario.messages.slice(0, shown).map((m, i) =>
          m.from === "system" ? (
            <p key={`${scenario.id}-${i}`} className="fade-rise-fast mx-auto w-fit max-w-full rounded-full border border-line bg-graphite px-4 py-2 text-center font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ash">
              {m.text}
            </p>
          ) : (
            <div key={`${scenario.id}-${i}`} className={`fade-rise-fast flex items-end gap-2 ${m.from === "visitor" ? "flex-row-reverse" : ""}`}>
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-graphite" aria-hidden>
                {m.from === "visitor" ? <User className="h-3.5 w-3.5 text-ash" /> : <Bot className="h-3.5 w-3.5 text-ash" />}
              </span>
              <p className={`max-w-[82%] rounded-2xl px-4 py-3 text-[0.95rem] leading-relaxed ${m.from === "visitor" ? "rounded-br-md bg-ink text-paper" : "rounded-bl-md border border-line bg-graphite text-ash"}`}>
                <span className="sr-only">{m.from === "visitor" ? "Visitor: " : "Assistant: "}</span>
                {m.text}
                {m.from === "visitor" && <CheckCheck className="ml-2 inline h-3.5 w-3.5 align-[-2px] opacity-60" aria-hidden />}
              </p>
            </div>
          ),
        )}
        {typing && (
          <p className="flex items-center gap-2 pl-9" aria-hidden>
            <span className="flex gap-1 rounded-2xl rounded-bl-md border border-line bg-graphite px-4 py-3">
              <span className="ai-dot" /><span className="ai-dot" style={{ animationDelay: "0.15s" }} /><span className="ai-dot" style={{ animationDelay: "0.3s" }} />
            </span>
          </p>
        )}
        {shown === 0 && !typing && <p className="pt-16 text-center font-mono text-xs uppercase tracking-[0.14em] text-stone">Demo starts when in view</p>}
      </div>
    </div>
  );
}
