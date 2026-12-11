import Link from "next/link";
import type { ReactNode } from "react";
import {
  asGroup,
  dashboardData,
  dateLabel,
  filterQuery,
  groupNames,
  labels,
  readFilters,
  type Index,
} from "@/lib/dashboard";
import { RequestViewLink } from "../../request-view-link";

const columns = [
  "Name",
  "Organization",
  "Email",
  "Request",
  "Status",
  "Received (UTC)",
  "Actions",
] as const;

function SubmissionCell({
  label,
  children,
}: {
  label: (typeof columns)[number];
  children: ReactNode;
}) {
  return (
    <td role="cell">
      <span
        aria-hidden="true"
        className="text-xs font-semibold text-cooperion-muted md:hidden"
      >
        {label}
      </span>
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </td>
  );
}

export default async function Submissions({
  params,
  searchParams,
}: PageProps<"/admin/[group]">) {
  const group = asGroup((await params).group);
  const parsed = readFilters(await searchParams);
  const filters = parsed.success
    ? parsed.data
    : { page: 1, sort: "newest" as const };
  const base = "/admin/" + group;
  const { data, meta } = await dashboardData<Index>(
    "/" + group + "?" + filterQuery(filters),
  );
  const pages = Math.max(1, Math.ceil(meta.total / meta.pageSize));
  return (
    <>
      <div className="ops-title">
        <h1>{groupNames[group]}</h1>
        <a
          href={"/admin/export/" + group + "?" + filterQuery(filters)}
          className="btn btn--line btn--sm"
        >
          Export CSV
        </a>
      </div>
      {!parsed.success && (
        <p role="alert" className="request-errors">
          Some filters were invalid. Review the dates and other selections.
        </p>
      )}
      <form method="get" action={base} className="ops-filters">
        <label className="col-span-full">
          Search
          <input
            className="field"
            name="q"
            type="search"
            defaultValue={filters.q}
            maxLength={120}
          />
        </label>
        <label>
          Status
          <select name="state" defaultValue={filters.state}>
            <option value="">All statuses</option>
            {Object.entries(labels).map(([key, label]) => (
              <option value={key} key={key}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {group === "product-requests" && (
          <label>
            Product
            <select name="product" defaultValue={filters.product}>
              <option value="">All products</option>
              {meta.productOptions.map((product) => (
                <option key={product.slug} value={product.slug}>
                  {product.name}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          From (UTC)
          <input
            className="field"
            type="date"
            name="from"
            defaultValue={filters.from}
          />
        </label>
        <label>
          To (UTC)
          <input
            className="field"
            type="date"
            name="to"
            defaultValue={filters.to}
          />
        </label>
        <label>
          Sort
          <select name="sort" defaultValue={filters.sort}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="name">Name</option>
          </select>
        </label>
        <div className="col-span-full flex flex-wrap items-center gap-3">
          <button className="btn btn--ink btn--sm max-md:min-h-11">
            Apply filters
          </button>
          <Link
            className="linkbtn inline-flex min-h-11 items-center"
            href={base}
          >
            Clear
          </Link>
        </div>
      </form>
      <div className="ops-table md:ops-card">
        <table role="table">
          <caption className="sr-only">{groupNames[group]}</caption>
          <thead role="rowgroup">
            <tr role="row">
              {columns.map((col) => (
                <th scope="col" role="columnheader" key={col}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {data.map((row) => (
              <tr key={row.documentId} role="row">
                <td role="cell" className="ops-row-name">
                  <Link href={`${base}/${row.documentId}`}>{row.fullName}</Link>
                </td>
                <SubmissionCell label="Organization">
                  {row.organization}
                </SubmissionCell>
                <SubmissionCell label="Email">{row.email}</SubmissionCell>
                <SubmissionCell label="Request">
                  {row.productName || row.requestType}
                </SubmissionCell>
                <SubmissionCell label="Status">
                  <span className="ops-state">{labels[row.state]}</span>
                </SubmissionCell>
                <SubmissionCell label="Received (UTC)">
                  <time dateTime={row.createdAt}>
                    {dateLabel(row.createdAt)}
                  </time>
                </SubmissionCell>
                <td role="cell" className="ops-row-actions">
                  <RequestViewLink
                    href={`${base}/${row.documentId}`}
                    requester={row.fullName}
                    className="max-md:min-h-11"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!data.length && (
          <p className="text-cooperion-muted">
            No submissions match these filters.
          </p>
        )}
      </div>
      <nav className="ops-pagination" aria-label="Submission pages">
        <span>
          {meta.total} {meta.total === 1 ? "submission" : "submissions"} · Page{" "}
          {meta.page} of {pages}
        </span>
        {meta.page > 1 && (
          <Link href={base + "?" + filterQuery(filters, meta.page - 1)}>
            Previous
          </Link>
        )}
        {meta.page < pages && (
          <Link href={base + "?" + filterQuery(filters, meta.page + 1)}>
            Next
          </Link>
        )}
      </nav>
    </>
  );
}
