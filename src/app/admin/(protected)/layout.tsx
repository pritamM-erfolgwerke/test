import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { dashboardData } from "@/lib/dashboard";
import { DashboardNavigation } from "../dashboard-navigation";

export default async function Protected({ children }: { children: ReactNode }) {
  const { data } = await dashboardData<{ data: { username: string } }>(
    "/session",
  );
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-cooperion-rule bg-white md:static">
        <div className="mx-auto flex min-h-16 max-w-site items-center justify-between gap-3 px-4 py-2 md:gap-5 md:px-gutter">
          <Link href="/admin">
            <Image
              src="/brand/logo.webp"
              alt="Cooperion admin"
              width={130}
              height={32}
            />
          </Link>
          <DashboardNavigation username={data.username} />
        </div>
      </header>
      <main className="mx-auto max-w-site px-4 pt-6 pb-10 md:px-gutter md:pt-8 md:pb-16">
        {children}
      </main>
    </>
  );
}
