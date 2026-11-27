import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Default location for the demo. Override with ?lat=&lon=&label=.
const DEFAULT = { lat: 40.7128, lon: -74.006, label: "New York, NY" };

// WMO weather codes → short label + icon key used by the client.
function describe(code: number): { label: string; icon: string } {
  if (code === 0) return { label: "Clear", icon: "sun" };
  if (code <= 2) return { label: "Mostly clear", icon: "cloud-sun" };
  if (code === 3) return { label: "Overcast", icon: "cloud" };
  if (code <= 48) return { label: "Fog", icon: "fog" };
  if (code <= 57) return { label: "Drizzle", icon: "rain" };
  if (code <= 67) return { label: "Rain", icon: "rain" };
  if (code <= 77) return { label: "Snow", icon: "snow" };
  if (code <= 82) return { label: "Showers", icon: "rain" };
  if (code <= 86) return { label: "Snow showers", icon: "snow" };
  if (code <= 99) return { label: "Thunderstorm", icon: "bolt" };
  return { label: "—", icon: "cloud" };
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const lat = searchParams.get("lat") ?? String(DEFAULT.lat);
  const lon = searchParams.get("lon") ?? String(DEFAULT.lon);
  const label = searchParams.get("label") ?? DEFAULT.label;

  try {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
      `&current=temperature_2m,apparent_temperature,weather_code` +
      `&daily=temperature_2m_max,temperature_2m_min` +
      `&temperature_unit=fahrenheit&timezone=auto&forecast_days=1`;

    const res = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(4500),
    });

    if (res.ok) {
      const d = await res.json();
      const code = d?.current?.weather_code ?? 3;
      const { label: cond, icon } = describe(code);
      return NextResponse.json({
        location: label,
        temp: Math.round(d?.current?.temperature_2m ?? 0),
        feelsLike: Math.round(d?.current?.apparent_temperature ?? 0),
        high: Math.round(d?.daily?.temperature_2m_max?.[0] ?? 0),
        low: Math.round(d?.daily?.temperature_2m_min?.[0] ?? 0),
        condition: cond,
        icon,
        live: true,
      });
    }
  } catch {
    // fall through
  }

  return NextResponse.json({
    location: label,
    temp: null,
    condition: "Unavailable",
    icon: "cloud",
    live: false,
  });
}
