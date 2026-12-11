import { createHash, timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

const digest = (value: string) => createHash("sha256").update(value).digest();
export async function POST(request: Request) {
  const secret = process.env.REVALIDATION_SECRET;
  const token = request.headers.get("authorization") ?? "";
  if (!secret || !timingSafeEqual(digest(token), digest("Bearer " + secret))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  revalidateTag("website-content", { expire: 0 });
  return NextResponse.json({ ok: true });
}
