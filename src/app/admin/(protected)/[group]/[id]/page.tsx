import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { documentId } from "@contracts";
import {
  asGroup,
  dashboardData,
  dateLabel,
  groupNames,
  labels,
  type Details,
  type State,
} from "@/lib/dashboard";
import { EditForm } from "../../../forms";

export default async function Submission({
  params,
}: PageProps<"/admin/[group]/[id]">) {
  const { group: segment, id } = await params;
  const group = asGroup(segment);
  if (!documentId.safeParse(id).success) notFound();
  const { data } = await dashboardData<{ data: Details }>(`/${group}/${id}`);
  const fields = [
    ["Email", data.email],
    ["Organization", data.organization],
    ["Country", data.country],
    ["Received (UTC)", dateLabel(data.createdAt)],
    ["Request type", data.requestType],
    ["Reference", data.reference],
    ["Product", data.productName],
    ["Area", data.area],
    ["Timeline", data.timeline],
    ["Budget", data.budget],
    ["Organization type", data.organizationType],
    ["Partner type", data.partnerType],
    ["Privacy consent", data.consent ? "Accepted" : "Not recorded"],
  ];
  return (
    <>
      <Link
        href={"/admin/" + group}
        className="inline-flex items-center gap-2 hover:underline"
        aria-label={`Back to ${groupNames[group].toLowerCase()}`}
      >
        <ArrowLeft size={18} aria-hidden="true" />
        {groupNames[group]}
      </Link>
      <div className="ops-title">
        <h1>{data.fullName}</h1>
        <span className="ops-state">{labels[data.state]}</span>
      </div>
      <div className="ops-detail">
        <section className="ops-card">
          <h2>Submission details</h2>
          <dl>
            {fields
              .filter(([, value]) => !!value)
              .map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
          <h2>Message</h2>
          <p className="whitespace-pre-wrap wrap-anywhere">{data.message}</p>
        </section>
        <section className="ops-card">
          <h2>Manage submission</h2>
          <EditForm
            group={group}
            id={id}
            value={data.state}
            options={Object.entries(labels) as [State, string][]}
            notes={data.internalNotes}
          />
        </section>
      </div>
    </>
  );
}
