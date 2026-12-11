import { dashboardGroups } from "@contracts";
import { csvRow } from "@/lib/csv";
import {
  adminToken,
  dashboardRequest,
  filterQuery,
  labels,
  readFilters,
  type Group,
  type Index,
} from "@/lib/dashboard";

export async function GET(
  request: Request,
  { params }: RouteContext<"/admin/export/[group]">,
) {
  const group = (await params).group as Group;
  if (!dashboardGroups.includes(group))
    return new Response(null, { status: 404 });
  const token = await adminToken();
  if (!token) return new Response(null, { status: 401 });
  const filters = readFilters(
    Object.fromEntries(new URL(request.url).searchParams),
  );
  if (!filters.success) return new Response(null, { status: 400 });
  const read = (page: number) =>
    dashboardRequest(
      "/" + group + "?" + filterQuery(filters.data, page),
      token,
    );
  try {
    const first = await read(1);
    if (!first.ok)
      return new Response(null, { status: first.status === 401 ? 401 : 502 });
    const initial: Index = await first.json();
    const encoder = new TextEncoder();
    async function* chunks() {
      yield csvRow([
        "Name",
        "Organization",
        "Email",
        "Request type",
        "Product",
        "Reference",
        "Status",
        "Received (UTC)",
      ]);
      const pages = Math.ceil(initial.meta.total / initial.meta.pageSize);
      for (let page = 1; page <= pages; page++) {
        const response = page === 1 ? null : await read(page);
        if (response && !response.ok)
          throw new Error("CSV export stopped before completion.");
        const result: Index = response ? await response.json() : initial;
        for (const row of result.data)
          yield csvRow([
            row.fullName,
            row.organization,
            row.email,
            row.requestType,
            row.productName,
            row.reference,
            labels[row.state],
            row.createdAt,
          ]);
      }
    }
    const rows = chunks();
    const stream = new ReadableStream<Uint8Array>({
      async pull(controller) {
        const result = await rows.next();
        if (result.done) controller.close();
        else controller.enqueue(encoder.encode(result.value));
      },
      async cancel() {
        await rows.return(undefined);
      },
    });
    return new Response(stream, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="cooperion-${group}.csv"`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch {
    return new Response(null, { status: 502 });
  }
}
