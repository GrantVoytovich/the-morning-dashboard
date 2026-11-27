import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Curated fallbacks so the widget is never empty if the upstream is down.
const FALLBACKS = [
  { quote: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { quote: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { quote: "Well done is better than well said.", author: "Benjamin Franklin" },
  { quote: "What we do now echoes in eternity.", author: "Marcus Aurelius" },
  { quote: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { quote: "Discipline equals freedom.", author: "Jocko Willink" },
  { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" },
];

export async function GET() {
  try {
    const res = await fetch("https://zenquotes.io/api/today", {
      cache: "no-store",
      headers: { "User-Agent": "the-morning-dashboard/1.0 (portfolio demo)" },
      signal: AbortSignal.timeout(4500),
    });
    if (res.ok) {
      const data = await res.json();
      const q = Array.isArray(data) ? data[0] : null;
      if (q?.q && q?.a) {
        return NextResponse.json({
          quote: String(q.q).trim(),
          author: String(q.a).trim(),
          source: "ZenQuotes",
          live: true,
        });
      }
    }
  } catch {
    // fall through to curated
  }

  const f = FALLBACKS[new Date().getDate() % FALLBACKS.length];
  return NextResponse.json({ ...f, source: "curated", live: false });
}
