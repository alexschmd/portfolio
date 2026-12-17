import { getWeather } from "@/lib/weather";

export async function GET() {
  try {
    return Response.json(await getWeather(), {
      headers: { "Cache-Control": "public, max-age=60" },
    });
  } catch {
    return new Response(null, { status: 503 });
  }
}
