"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Send, X } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const AVATAR_SRC = "/chatbot-kelly.jpg";
const GEMINI_STAR_SRC = "/brand/gemini-star.png";

function GeminiStar({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={GEMINI_STAR_SRC}
      alt=""
      aria-hidden
      width={size}
      height={size}
      className={`gemini-star-img shrink-0 ${className}`}
      style={{ width: size, height: size }}
    />
  );
}

const TOPIC_BUTTONS = [
  "What is the funding target?",
  "What is the starting investment?",
  "What is the investment horizon?",
  "How does profit-sharing work?",
  "What are the risks?",
  "How do I enquire?",
  "About AppFR",
  "Investment Opportunity",
  "Why AppFR?",
  "FAQ",
  "Proposed Terms",
  "Legal & Risk Disclosure",
];

const LOCAL_ANSWERS: { match: RegExp; reply: string }[] = [
  {
    match: /funding target|total funding|how much.*raise/i,
    reply:
      "The proposed total funding target is ₹5,00,000 – ₹10,00,000. These are proposed terms only and subject to formal documentation.",
  },
  {
    match: /starting investment|minimum investment|minimum|how much.*invest/i,
    reply:
      "The proposed starting investment is ₹50,000. All terms are indicative and subject to due diligence.",
  },
  {
    match: /horizon|duration|period|how long|18/i,
    reply:
      "The proposed investment horizon is 18 months. Terms are indicative and subject to formal documentation.",
  },
  {
    match: /profit|sharing|return|equity|revenue/i,
    reply:
      "Profit-sharing and return structures are proposed terms discussed during due diligence. Please submit an enquiry at /#enquiry for the detailed structure.",
  },
  {
    match: /risk|safe|guarantee/i,
    reply:
      "Investment involves risk, including possible loss of some or all capital. Nothing is guaranteed. Please read the Investment Risk Disclosure at /risk-disclosure.",
  },
  {
    match: /enquir|contact|apply|invest how|sign up/i,
    reply:
      "To enquire, please use the investor enquiry form at /#enquiry. Our team will get back to you.",
  },
  {
    match: /about appfr|about|venture/i,
    reply:
      "AppFR is an ambitious next-generation social technology venture focused on building digital platforms that create meaningful opportunities for users and businesses.",
  },
  {
    match: /opportunity|investment opportunity/i,
    reply:
      "AppFR offers an early-stage investment opportunity in a next-generation social technology venture. See the Investment Opportunity section on the website for proposed terms.",
  },
  {
    match: /why appfr|why/i,
    reply:
      "AppFR combines a clear vision, a focused social technology roadmap, and a proposed 18-month investment horizon. See the Why AppFR section for more details.",
  },
  {
    match: /faq|frequently/i,
    reply:
      "You can find answers to common investor questions in the FAQ section on the website. For anything else, please use the enquiry form at /#enquiry.",
  },
  {
    match: /proposed terms|terms/i,
    reply:
      "Proposed terms include a ₹5,00,000 – ₹10,00,000 funding target, ₹50,000 starting investment, and an 18-month horizon. All terms are subject to formal documentation and due diligence.",
  },
  {
    match: /legal|risk disclosure|disclaimer/i,
    reply:
      "Nothing on this website is an offer to sell securities or investment advice. Please read our Investment Risk Disclosure at /risk-disclosure.",
  },
];

function localReply(text: string): string {
  for (const r of LOCAL_ANSWERS) {
    if (r.match.test(text)) return r.reply;
  }
  return "I can answer questions about the funding target (₹5L–₹10L), starting investment (₹50,000), 18-month horizon, risks, and how to enquire at /#enquiry.";
}

export function Chatbot() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Welcome to AppFR. I'm Kelly, your investor assistant. Tap a topic below or ask me anything about the proposed funding, terms, risks, or how to enquire.",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open, busy]);

  if (pathname.startsWith("/admin")) return null;

  async function send(text: string) {
    const content = text.trim();
    if (!content || busy) return;

    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);

    await new Promise((resolve) => setTimeout(resolve, 3000));

    let reply = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      if (res.ok) {
        const json = await res.json();
        reply = json.reply ?? "";
      }
    } catch {
      // fallback
    }

    if (!reply) reply = localReply(content);

    setMessages([...next, { role: "assistant", content: reply }]);
    setBusy(false);
  }

  return (
    <div className="fixed bottom-5 right-4 z-[70] sm:bottom-7 sm:right-7">
      {open && (
        <section
          aria-label="Kelly - AppFR AI Model"
          className="mb-4 flex h-[min(600px,calc(100vh-8rem))] w-[calc(100vw-2rem)] max-w-[420px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#070b14]/90 shadow-[0_0_50px_-10px_rgba(59,130,246,0.45)] backdrop-blur-2xl"
        >
          {/* Header — Profile photo with green dot; Online text no green dot */}
          <header className="relative flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-blue-500/10 via-transparent to-blue-500/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="relative h-10 w-10 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={AVATAR_SRC}
                  alt="Kelly"
                  className="h-10 w-10 rounded-full border border-blue-400/40 object-cover shadow-[0_0_20px_-4px_rgba(59,130,246,0.7)]"
                />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#070b14] bg-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-semibold tracking-wide text-white">Kelly - AppFR AI Model</p>
                {busy ? (
                  <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-blue-200">
                    <GeminiStar size={14} />
                    Kelly is typing
                    <span className="inline-flex gap-0.5">
                      <span className="h-1 w-1 animate-bounce rounded-full bg-blue-400 [animation-delay:-0.3s]" />
                      <span className="h-1 w-1 animate-bounce rounded-full bg-blue-400 [animation-delay:-0.15s]" />
                      <span className="h-1 w-1 animate-bounce rounded-full bg-blue-400" />
                    </span>
                  </p>
                ) : (
                  <p className="mt-0.5 text-[11px] font-medium text-emerald-300">Online</p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </header>

          {/* Messages */}
          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-5" aria-live="polite">
            {messages.map((m, i) => (
              <div
                key={i}
                className={m.role === "user" ? "flex justify-end" : "flex items-start justify-start gap-2.5"}
              >
                {m.role === "assistant" && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={AVATAR_SRC}
                    alt=""
                    aria-hidden
                    className="mt-0.5 h-7 w-7 shrink-0 rounded-full border border-blue-400/30 object-cover"
                  />
                )}
                <div
                  className={`max-w-[82%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${
                    m.role === "user"
                      ? "rounded-br-md border border-blue-400/40 bg-gradient-to-br from-blue-600/80 to-blue-500/50 text-white shadow-[0_0_20px_-8px_rgba(59,130,246,0.9)]"
                      : "rounded-bl-md border border-white/10 bg-white/[0.04] text-slate-200"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {/* Typing indicator — Meta style 3 dots only (NO profile) */}
            {busy && (
              <div className="flex justify-start">
                <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.04] px-4 py-3">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-blue-300 [animation-delay:-0.3s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-blue-300 [animation-delay:-0.15s]" />
                  <span className="h-2 w-2 animate-bounce rounded-full bg-blue-300" />
                </div>
              </div>
            )}

            {/* Topic buttons */}
            {messages.length === 1 && !busy && (
              <div className="pt-2">
                <p className="mb-2 flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-blue-300/60">
                  <GeminiStar size={16} />
                  Explore AppFR
                </p>
                <div className="flex flex-wrap gap-2">
                  {TOPIC_BUTTONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-blue-400/25 bg-blue-500/10 px-3.5 py-1.5 text-xs text-blue-100 transition hover:border-blue-400/60 hover:bg-blue-500/20 hover:text-white"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          {/* Input */}
          <form
            className="border-t border-white/10 bg-black/30 p-3"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <div className="flex items-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-3 py-2 transition focus-within:border-blue-400/60 focus-within:shadow-[0_0_20px_-6px_rgba(59,130,246,0.6)]">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={500}
                placeholder="Ask about funding, terms, or enquiry…"
                aria-label="Your question"
                className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                aria-label="Send"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-[0_0_18px_-4px_rgba(59,130,246,0.9)] transition hover:from-blue-400 hover:to-blue-500 disabled:opacity-40"
              >
                <Send size={15} />
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="group relative flex items-center gap-2.5 rounded-full border border-blue-400/40 bg-gradient-to-r from-blue-600/90 to-blue-500/80 py-2 pl-2 pr-5 text-sm font-medium text-white shadow-[0_0_30px_-6px_rgba(59,130,246,0.9)] backdrop-blur-xl transition hover:border-blue-300/70 hover:shadow-[0_0_40px_-4px_rgba(59,130,246,1)]"
        >
          <span className="absolute inset-0 -z-10 rounded-full bg-blue-500/30 blur-xl transition group-hover:bg-blue-400/40" />
          {open ? (
            <>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
                <X size={16} aria-hidden />
              </span>
              Close
            </>
          ) : (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={AVATAR_SRC}
                alt=""
                aria-hidden
                className="h-9 w-9 rounded-full border-2 border-white/70 object-cover"
              />
              Ask Kelly - AppFR AI Model
            </>
          )}
        </button>
      </div>
    </div>
  );
}