import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type WikiEvent = {
  text: string;
  year: number;
  pages?: {
    content_urls?: { desktop?: { page?: string } };
  }[];
};

export async function GET() {
  const now = new Date();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");

  try {
    const res = await fetch(
      `https://en.wikipedia.org/api/rest_v1/feed/onthisday/selected/${mm}/${dd}`,
      {
        cache: "no-store",
        headers: {
          // Wikimedia asks automated clients to identify themselves.
          "User-Agent":
            "the-morning-dashboard/1.0 (portfolio demo; contact via github.com/GrantVoytovich)",
          "Api-User-Agent":
            "the-morning-dashboard/1.0 (portfolio demo)",
        },
        signal: AbortSignal.timeout(5000),
      },
    );

    if (res.ok) {
      const data = (await res.json()) as { selected?: WikiEvent[] };
      const events = (data.selected ?? [])
        .filter((e) => e.text && e.year)
        .sort((a, b) => b.year - a.year)
        .slice(0, 4)
        .map((e) => ({
          year: e.year,
          text: e.text,
          url: e.pages?.[0]?.content_urls?.desktop?.page ?? null,
        }));

      if (events.length > 0) {
        return NextResponse.json({
          date: `${mm}-${dd}`,
          events,
          source: "Wikipedia",
          live: true,
        });
      }
    }
  } catch {
    // fall through
  }

  return NextResponse.json({
    date: `${mm}-${dd}`,
    events: [],
    source: "Wikipedia",
    live: false,
  });
}
