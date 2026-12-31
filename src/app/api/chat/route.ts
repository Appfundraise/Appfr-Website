import { NextResponse } from "next/server";

type Msg = { role: "user" | "assistant"; content: string };

const KNOWLEDGE = `
AppFR is an ambitious next-generation social technology venture.

Funding target: ₹5,00,000 – ₹10,00,000 (Total Funding Target).
Starting investment: ₹50,000 (Starting Investment).
Investment horizon: 18 Months (Proposed Investment Horizon).
All figures are proposed fundraising terms only - not guaranteed returns or guaranteed profits.
Investment involves risk, including possible loss of some or all capital.
AppFR does not accept investment funds through the website.
Nothing on the website is an offer to sell securities or investment advice.
To enquire: use the investor enquiry form at /#enquiry.
Risk disclosure: /risk-disclosure.
Proposed terms, FAQ, About, Opportunity, Why AppFR sections are available on the website.
`;

const FALLBACK_RULES: { match: RegExp; reply: string }[] = [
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
    match: /securities|offer|legal|regulat|disclosure/i,
    reply:
      "Nothing on this website is an offer to sell securities or investment advice. All investments are subject to formal documentation, due diligence and applicable laws. Please read the Investment Risk Disclosure at /risk-disclosure.",
  },
];

function ruleReply(text: string): string | null {
  for (const r of FALLBACK_RULES) {
    if (r.match.test(text)) return r.reply;
  }
  return null;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const messages: Msg[] = Array.isArray(body?.messages) ? body.messages : [];
    const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content ?? "";

    if (!lastUser.trim()) {
      return NextResponse.json({ reply: "Please ask a question about AppFR." });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      const r = ruleReply(lastUser);
      return NextResponse.json({
        reply:
          r ??
          "I can answer questions about the funding target (₹5L–₹10L), starting investment (₹50,000), 18-month horizon, risks, and how to enquire at /#enquiry.",
      });
    }

    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.3,
        max_tokens: 300,
        messages: [
          {
            role: "system",
            content:
              "You are Kelly, the AppFR investor assistant. Answer ONLY using the knowledge below. " +
              "If the answer is not in the knowledge, say you don't have that information and direct the user to the investor enquiry form at /#enquiry. " +
              "Never give financial advice. Never promise returns. Keep answers short, professional and factual.\n\n" +
              KNOWLEDGE,
          },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
      }),
    });

    if (!res.ok) {
      const r = ruleReply(lastUser);
      return NextResponse.json({
        reply: r ?? "Sorry, I couldn't answer that right now. Please try again or use the enquiry form.",
      });
    }

    const json = await res.json();
    const reply = json?.choices?.[0]?.message?.content?.trim();
    return NextResponse.json({
      reply: reply ?? "Sorry, I couldn't answer that. Please use the investor enquiry form at /#enquiry.",
    });
  } catch {
    return NextResponse.json({ reply: "Something went wrong. Please try again." }, { status: 200 });
  }
}