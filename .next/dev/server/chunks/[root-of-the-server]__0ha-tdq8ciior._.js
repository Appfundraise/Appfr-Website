module.exports = [
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/src/app/api/chat/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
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
const FALLBACK_RULES = [
    {
        match: /funding target|total funding|how much.*raise/i,
        reply: "The proposed total funding target is ₹5,00,000 – ₹10,00,000. These are proposed terms only and subject to formal documentation."
    },
    {
        match: /starting investment|minimum investment|minimum|how much.*invest/i,
        reply: "The proposed starting investment is ₹50,000. All terms are indicative and subject to due diligence."
    },
    {
        match: /horizon|duration|period|how long|18/i,
        reply: "The proposed investment horizon is 18 months. Terms are indicative and subject to formal documentation."
    },
    {
        match: /profit|sharing|return|equity|revenue/i,
        reply: "Profit-sharing and return structures are proposed terms discussed during due diligence. Please submit an enquiry at /#enquiry for the detailed structure."
    },
    {
        match: /risk|safe|guarantee/i,
        reply: "Investment involves risk, including possible loss of some or all capital. Nothing is guaranteed. Please read the Investment Risk Disclosure at /risk-disclosure."
    },
    {
        match: /enquir|contact|apply|invest how|sign up/i,
        reply: "To enquire, please use the investor enquiry form at /#enquiry. Our team will get back to you."
    },
    {
        match: /about appfr|about|venture/i,
        reply: "AppFR is an ambitious next-generation social technology venture focused on building digital platforms that create meaningful opportunities for users and businesses."
    },
    {
        match: /opportunity|investment opportunity/i,
        reply: "AppFR offers an early-stage investment opportunity in a next-generation social technology venture. See the Investment Opportunity section on the website for proposed terms."
    },
    {
        match: /why appfr|why/i,
        reply: "AppFR combines a clear vision, a focused social technology roadmap, and a proposed 18-month investment horizon. See the Why AppFR section for more details."
    },
    {
        match: /faq|frequently/i,
        reply: "You can find answers to common investor questions in the FAQ section on the website. For anything else, please use the enquiry form at /#enquiry."
    },
    {
        match: /proposed terms|terms/i,
        reply: "Proposed terms include a ₹5,00,000 – ₹10,00,000 funding target, ₹50,000 starting investment, and an 18-month horizon. All terms are subject to formal documentation and due diligence."
    },
    {
        match: /securities|offer|legal|regulat|disclosure/i,
        reply: "Nothing on this website is an offer to sell securities or investment advice. All investments are subject to formal documentation, due diligence and applicable laws. Please read the Investment Risk Disclosure at /risk-disclosure."
    }
];
function ruleReply(text) {
    for (const r of FALLBACK_RULES){
        if (r.match.test(text)) return r.reply;
    }
    return null;
}
async function POST(req) {
    try {
        const body = await req.json();
        const messages = Array.isArray(body?.messages) ? body.messages : [];
        const lastUser = [
            ...messages
        ].reverse().find((m)=>m.role === "user")?.content ?? "";
        if (!lastUser.trim()) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                reply: "Please ask a question about AppFR."
            });
        }
        const apiKey = process.env.OPENAI_API_KEY;
        if (!apiKey) {
            const r = ruleReply(lastUser);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                reply: r ?? "I can answer questions about the funding target (₹5L–₹10L), starting investment (₹50,000), 18-month horizon, risks, and how to enquire at /#enquiry."
            });
        }
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                temperature: 0.3,
                max_tokens: 300,
                messages: [
                    {
                        role: "system",
                        content: "You are Kelly, the AppFR investor assistant. Answer ONLY using the knowledge below. " + "If the answer is not in the knowledge, say you don't have that information and direct the user to the investor enquiry form at /#enquiry. " + "Never give financial advice. Never promise returns. Keep answers short, professional and factual.\n\n" + KNOWLEDGE
                    },
                    ...messages.map((m)=>({
                            role: m.role,
                            content: m.content
                        }))
                ]
            })
        });
        if (!res.ok) {
            const r = ruleReply(lastUser);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                reply: r ?? "Sorry, I couldn't answer that right now. Please try again or use the enquiry form."
            });
        }
        const json = await res.json();
        const reply = json?.choices?.[0]?.message?.content?.trim();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            reply: reply ?? "Sorry, I couldn't answer that. Please use the investor enquiry form at /#enquiry."
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            reply: "Something went wrong. Please try again."
        }, {
            status: 200
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0ha-tdq8ciior._.js.map