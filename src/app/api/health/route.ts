import { cmsFetch } from "@/lib/cms";

export async function GET() {
  try {
    const cms = await cmsFetch("/health", { cache: "no-store" }, 4000);
    if (cms.ok)
      return Response.json(
        { ok: true },
        { headers: { "Cache-Control": "no-store" } },
      );
  } catch {
    // Report readiness without leaking the internal CMS address.
  }
  return Response.json(
    { ok: false },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );
}
