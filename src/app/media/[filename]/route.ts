import { cmsUrl } from "@/lib/cms";
import { uploadName } from "@/lib/urls";

const allowed = /^(image\/(jpeg|png|webp|avif|gif)|application\/pdf)$/;
export async function GET(
  _: Request,
  context: RouteContext<"/media/[filename]">,
) {
  const { filename } = await context.params;
  if (!uploadName.test(filename) || filename.startsWith("."))
    return new Response(null, { status: 404 });
  try {
    const upstream = await fetch(new URL("/uploads/" + filename, cmsUrl()), {
      redirect: "error",
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    const type = upstream.headers.get("content-type")?.split(";")[0] ?? "";
    if (!upstream.ok || !allowed.test(type))
      return new Response(null, { status: 404 });
    return new Response(upstream.body, {
      headers: {
        "Content-Type": type,
        "Cache-Control": "public, max-age=3600",
        "X-Content-Type-Options": "nosniff",
        ...(type === "application/pdf" && {
          "Content-Disposition": "attachment",
        }),
      },
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
