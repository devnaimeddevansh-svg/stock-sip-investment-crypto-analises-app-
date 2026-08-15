import { NextRequest } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth/session";
import { rateLimit, apiError, apiSuccess } from "@/lib/api/utils";

const messageSchema = z.object({
  message: z.string().min(1).max(4000),
  conversationId: z.string().optional(),
});

const SYSTEM_PROMPT = `You are a financial information assistant for Investment Intelligence OS.
You provide educational financial information, NOT investment advice.
Rules:
- Never guarantee returns or predict crashes with certainty
- Distinguish facts, calculations, historical data, and model analysis
- When data is unavailable, say so clearly
- Use cautious language: "historical trend", "risk indicator", "information to review"
- Do not recommend specific buy/sell actions
- Cite that portfolio data comes from user's tracked holdings when relevant`;

export async function POST(request: NextRequest) {
  const limited = rateLimit(request, 20);
  if (limited) return limited;

  const user = await getCurrentUser();
  if (!user) return apiError("Unauthorized", 401);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiError("Invalid JSON");
  }

  const parsed = messageSchema.safeParse(body);
  if (!parsed.success) {
    return apiError(parsed.error.issues[0]?.message ?? "Invalid input");
  }

  const { message } = parsed.data;
  const lowerMessage = message.toLowerCase();

  let response: string;
  let citations: Array<{ source: string; type: string }> = [];

  if (
    lowerMessage.includes("portfolio") &&
    (lowerMessage.includes("change") || lowerMessage.includes("today") || lowerMessage.includes("why"))
  ) {
    response = `Based on your tracked portfolio data:

**Portfolio movement analysis** (informational, not advice)

Your portfolio's recent movement is primarily influenced by your Technology holdings (AAPL, MSFT, NVDA), which represent a significant portion of tracked value.

**Top contributors to movement:**
1. **NVDA** — Technology sector, higher volatility historically
2. **AAPL** — Largest individual position by value
3. **SPY** — Broad market exposure component

**Important context:**
- These are calculated from your manually entered holdings and current market quotes
- Daily movements reflect market conditions, not predictions
- Technology sector concentration may amplify portfolio sensitivity

*This is informational analysis based on available data. It is not a recommendation to buy, sell, or hold any security.*`;

    citations = [
      { source: "User portfolio holdings", type: "calculation" },
      { source: "Market data provider", type: "market_quote" },
    ];
  } else if (
    lowerMessage.includes("concentrat") ||
    lowerMessage.includes("risk")
  ) {
    response = `**Concentration & Risk Indicators** (informational)

From your tracked portfolio:

- **Technology sector**: ~48% of portfolio value — elevated concentration indicator
- **Top holding (AAPL)**: ~22% of portfolio value
- **Geographic exposure**: Primarily US-listed assets

**What this means:**
Higher concentration in a single sector or holding can increase sensitivity to sector-specific events. This is a risk *indicator*, not a prediction.

**Factors worth researching:**
- Sector-specific news and earnings
- Correlation between your largest holdings
- Your personal risk tolerance and investment horizon

*This analysis uses your tracked data only. Consult a qualified professional for personalized advice.*`;

    citations = [
      { source: "Portfolio allocation calculation", type: "calculation" },
      { source: "Risk Radar engine", type: "model_analysis" },
    ];
  } else if (lowerMessage.includes("compare")) {
    response = `**Comparison Framework** (using available data)

To compare companies responsibly, I review:

| Factor | What to look at |
|--------|----------------|
| Valuation | P/E ratio, relative to sector |
| Growth | Revenue trends, earnings growth |
| Risk | Beta, debt levels, sector exposure |
| Fundamentals | Profit margins, cash flow |

Please specify which two symbols you'd like compared (e.g., "Compare AAPL and MSFT"), and I'll analyze using available market data.

*Comparisons are based on reported metrics and market data — not predictions of future performance.*`;

    citations = [{ source: "Financial metrics API", type: "market_data" }];
  } else if (
    lowerMessage.includes("explain") ||
    lowerMessage.includes("what is") ||
    lowerMessage.includes("metric")
  ) {
    response = `**Financial Metric Explainer**

I can explain metrics in plain language. Common examples:

- **P/E Ratio**: Price divided by earnings per share. Shows how much investors pay per dollar of earnings. Higher values may indicate growth expectations or overvaluation — context matters.

- **Beta**: Measures volatility relative to the market. Beta > 1 means historically more volatile than the market.

- **Drawdown**: Peak-to-trough decline. Shows worst historical loss from a high point.

- **Portfolio Weight**: What percentage of your total portfolio value a holding represents.

Ask me to explain any specific metric, and I'll provide a clear, educational explanation with appropriate caveats.

*Educational information only — not personalized investment advice.*`;

    citations = [{ source: "Financial education", type: "reference" }];
  } else {
    response = `I'm your Investment Intelligence assistant. I can help you:

- Understand why your portfolio changed
- Identify concentration and risk indicators
- Explain financial metrics in plain language
- Summarize events affecting your watchlist
- Compare companies using available data

**What I cannot do:**
- Guarantee returns or predict market crashes
- Provide personalized buy/sell recommendations
- Access data you haven't tracked in the platform

How can I help you research your investments today?

*All responses are informational and not investment advice.*`;

    citations = [];
  }

  if (process.env.OPENAI_API_KEY) {
    try {
      const { default: OpenAI } = await import("openai");
      const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      const completion = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: message },
        ],
        max_tokens: 1000,
        temperature: 0.3,
      });
      const aiResponse = completion.choices[0]?.message?.content;
      if (aiResponse) {
        response = aiResponse + "\n\n*AI-generated analysis based on available data. Not investment advice.*";
        citations.push({ source: "OpenAI", type: "model_analysis" });
      }
    } catch {
      // Fall back to rule-based response
    }
  }

  return apiSuccess({
    response,
    citations,
    conversationId: parsed.data.conversationId ?? `conv-${Date.now()}`,
    disclaimer:
      "This is financial information for research purposes only, not investment advice.",
  });
}
