import Link from "next/link";
import {
  dashboardData,
  dateLabel,
  groupNames,
  labels,
  type Group,
  type Item,
} from "@/lib/dashboard";
import { RequestViewLink } from "../request-view-link";

interface Overview {
  totalEnquiries: number;
  newEnquiries: number;
  totalRequests: number;
  pendingRequests: number;
  resolvedRequests: number;
  recent: (Pick<Item, "fullName" | "documentId" | "state" | "createdAt"> & {
    group: Group;
  })[];
}

export default async function Dashboard() {
  const { data } = await dashboardData<{ data: Overview }>("/overview");
  const statistics = [
    ["Total enquiries", data.totalEnquiries],
    ["New enquiries", data.newEnquiries],
    ["Total product requests", data.totalRequests],
    ["Pending requests", data.pendingRequests],
    ["Resolved requests", data.resolvedRequests],
  ] as const;
  return (
    <>
      <h1>Overview</h1>
      <dl className="ops-stat-grid">
        {statistics.map(([label, value]) => (
          <div key={label} className="ops-card">
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <section className="ops-card">
        <h2>Recent submissions</h2>
        {data.recent.length ? (
          <ul className="ops-recent">
            {data.recent.map((item) => (
              <li key={item.documentId}>
                <Link
                  href={`/admin/${item.group}/${item.documentId}`}
                  className="col-start-1 row-start-1 min-w-0 font-semibold wrap-anywhere md:w-[min(100%,14rem)]"
                >
                  {item.fullName}
                </Link>
                <span className="col-start-1 row-start-2 text-sm md:text-base">
                  {groupNames[item.group]}
                </span>
                <span className="ops-state col-start-2 row-start-1 justify-self-end">
                  {labels[item.state]}
                </span>
                <time
                  className="col-start-1 row-start-3 min-w-0 text-sm text-cooperion-muted"
                  dateTime={item.createdAt}
                >
                  {dateLabel(item.createdAt)}
                </time>
                <RequestViewLink
                  href={`/admin/${item.group}/${item.documentId}`}
                  requester={item.fullName}
                  className="col-start-2 row-start-2 row-span-2 self-end max-md:min-h-11 md:ml-auto md:self-auto"
                />
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-cooperion-muted">No submissions yet.</p>
        )}
      </section>
    </>
  );
}
