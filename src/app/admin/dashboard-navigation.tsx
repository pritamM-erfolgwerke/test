"use client";

import { Inbox, LayoutDashboard, Menu, Package, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { logout } from "./actions";

const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/product-requests", label: "Product requests", icon: Package },
];

function DashboardLinks({ close }: { close?: () => void }) {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Dashboard"
      className={
        close ? "grid gap-1 p-3" : "mr-auto hidden items-center gap-1 md:flex"
      }
    >
      {links.map(({ href, label, icon: Icon }) => {
        const active =
          pathname === href ||
          (href !== "/admin" && pathname.startsWith(href + "/"));
        return (
          <Link
            key={href}
            href={href}
            onClick={close}
            aria-current={active ? "page" : undefined}
            className="inline-flex min-h-11 items-center gap-3 rounded-md px-3 py-2 font-semibold text-cooperion-ink hover:bg-cooperion-grey aria-[current=page]:bg-cooperion-blue/10 aria-[current=page]:text-cooperion-blue"
          >
            {close && (
              <Icon size={19} className="shrink-0" aria-hidden="true" />
            )}
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function SignOut({
  username,
  className,
}: {
  username: string;
  className: string;
}) {
  return (
    <form action={logout} className={className}>
      <button
        className="btn btn--line btn--sm min-h-11 w-full"
        aria-label={"Sign out " + username}
      >
        Sign out
      </button>
    </form>
  );
}

export function DashboardNavigation({ username }: { username: string }) {
  const drawer = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const menuId = useId();
  const titleId = menuId + "-title";
  const close = () => drawer.current?.close();

  useEffect(() => {
    const desktop = matchMedia("(min-width: 48rem)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) drawer.current?.close();
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <>
      <DashboardLinks />
      <SignOut username={username} className="hidden md:block" />
      <button
        type="button"
        className="grid size-11 place-items-center rounded-md border border-cooperion-rule text-cooperion-ink hover:bg-cooperion-grey md:hidden"
        aria-label="Open dashboard menu"
        aria-controls={menuId}
        aria-expanded={expanded}
        onClick={() => {
          drawer.current?.showModal();
          setExpanded(true);
        }}
      >
        <Menu size={22} aria-hidden="true" />
      </button>
      <dialog
        id={menuId}
        ref={drawer}
        aria-labelledby={titleId}
        className="fixed inset-y-0 right-auto left-0 m-0 h-dvh max-h-none w-[min(20rem,calc(100%_-_3rem))] max-w-none overflow-y-auto overscroll-contain bg-white text-cooperion-ink shadow-xl backdrop:bg-cooperion-ink/50"
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="flex min-h-full flex-col">
          <div className="flex min-h-16 items-center justify-between gap-3 border-b border-cooperion-rule px-4">
            <h2 id={titleId} className="mb-0! text-lg!">
              Dashboard
            </h2>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-md hover:bg-cooperion-grey"
              aria-label="Close dashboard menu"
              onClick={close}
            >
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <DashboardLinks close={close} />
          <SignOut
            username={username}
            className="mt-auto border-t border-cooperion-rule p-4"
          />
        </div>
      </dialog>
    </>
  );
}
