import { Eye } from "lucide-react";
import Link from "next/link";

export function RequestViewLink({
  href,
  requester,
  className = "",
}: {
  href: string;
  requester: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`btn btn--line btn--sm ${className}`}
      aria-label={`View request from ${requester}`}
    >
      <Eye size={16} aria-hidden="true" />
      View
    </Link>
  );
}
