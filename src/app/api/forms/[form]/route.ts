import { NextResponse } from "next/server";
import { messageSchema, subscribeSchema } from "@contracts";
import { cmsFetch, serviceHeaders } from "@/lib/cms";
import { clientAddress, sameOrigin } from "@/lib/http";

export async function POST(
  request: Request,
  context: RouteContext<"/api/forms/[form]">,
) {
  const { form } = await context.params;
  if (form !== "request" && form !== "newsletter")
    return new Response(null, { status: 404 });
  if (!sameOrigin(request.headers.get("origin")))
    return new Response(null, { status: 403 });
  if (!request.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  if (Number(request.headers.get("content-length")) > 24000)
    return new Response(null, { status: 413 });
  try {
    const payload = await request.text();
    if (payload.length > 24000) return new Response(null, { status: 413 });
    let data: unknown;
    try {
      data = JSON.parse(payload);
    } catch {
      return new Response(null, { status: 400 });
    }
    const result = (
      form === "request" ? messageSchema : subscribeSchema
    ).safeParse(data);
    if (!result.success)
      return NextResponse.json(
        { error: "Check the required fields." },
        { status: 422 },
      );
    const upstream = await cmsFetch("/" + form, {
      method: "POST",
      headers: serviceHeaders(clientAddress(request.headers)),
      body: JSON.stringify(result.data),
      cache: "no-store",
    });
    if (upstream.ok) return NextResponse.json({ ok: true }, { status: 202 });
    if (upstream.status === 429)
      return NextResponse.json(
        { error: "Please wait before trying again." },
        {
          status: 429,
          headers: {
            "Retry-After": upstream.headers.get("Retry-After") ?? "60",
          },
        },
      );
    if (upstream.status === 400)
      return NextResponse.json(
        { error: "Check the request details." },
        { status: 422 },
      );
  } catch {
    // Keep transport and parsing details private.
  }
  return NextResponse.json(
    { error: "The submission service is temporarily unavailable." },
    { status: 503 },
  );
}
