"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Menu, ShoppingCart, X } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Media, MenuLink, Product } from "@/lib/content-types";
import {
  localizedHref,
  localizedPath,
  withoutLocale,
  type WebsiteLocale,
} from "@/lib/locale";
import { contactPath, mediaPath, safeLink } from "@/lib/urls";

type Item = {
  slug: string;
  name: string;
  price?: string | null;
  quantity: number;
};
const Cart = createContext({
  items: [] as Item[],
  add: (_product: Product) => {},
  change: (_slug: string, _quantity: number) => {},
  clear: () => {},
  open: () => {},
});
const cartKey = "cooperion-request-cart";
const SiteLocale = createContext<WebsiteLocale>("en");

export const useCart = () => useContext(Cart);
export const useSiteLocale = () => useContext(SiteLocale);

export function SiteInteractions({
  locale,
  children,
}: {
  locale: WebsiteLocale;
  children: ReactNode;
}) {
  const german = locale === "de";
  const [items, setItems] = useState<Item[]>([]);
  const [ready, setReady] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const [announcement, setAnnouncement] = useState("");
  useEffect(() => {
    // Local storage is optional, including in private browsing.
    try {
      const data: unknown = JSON.parse(localStorage.getItem(cartKey) ?? "[]");
      if (Array.isArray(data))
        setItems(
          data
            .filter(
              (item) =>
                item &&
                typeof item.slug === "string" &&
                typeof item.name === "string" &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0,
            )
            .slice(0, 20),
        );
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) {
      try {
        localStorage.setItem(cartKey, JSON.stringify(items));
      } catch {}
    }
  }, [items, ready]);
  useEffect(() => {
    if (!announcement) return;
    const timeout = setTimeout(() => setAnnouncement(""), 3000);
    return () => clearTimeout(timeout);
  }, [announcement]);

  function change(slug: string, quantity: number) {
    setItems((current) =>
      current
        .map((item) => (item.slug === slug ? { ...item, quantity } : item))
        .filter((item) => item.quantity > 0),
    );
  }
  function add(product: Product) {
    setItems((current) =>
      current.some((item) => item.slug === product.slug)
        ? current.map((item) =>
            item.slug === product.slug
              ? { ...item, quantity: Math.min(99, item.quantity + 1) }
              : item,
          )
        : [
            ...current.slice(0, 19),
            {
              slug: product.slug,
              name: product.name,
              price: product.priceLabel,
              quantity: 1,
            },
          ],
    );
    setAnnouncement(
      german
        ? product.name + " wurde zum Warenkorb hinzugefügt."
        : "Added to cart: " + product.name,
    );
  }

  return (
    <SiteLocale.Provider value={locale}>
      <Cart.Provider
        value={{
          items,
          add,
          change,
          clear: () => setItems([]),
          open: () => drawer.current?.showModal(),
        }}
      >
        {children}
        <dialog
          className="drawer is-open"
          ref={drawer}
          aria-labelledby="request-cart-title"
        >
          <div className="drawer__h">
            <h2 id="request-cart-title">
              {german ? "Ihr Warenkorb" : "Your cart"}
            </h2>
            <button
              className="iconbtn"
              aria-label={german ? "Warenkorb schließen" : "Close cart"}
              onClick={() => drawer.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <div className="drawer__items">
            {!items.length && (
              <p className="text-note text-cooperion-muted">
                {german ? "Ihr Warenkorb ist leer." : "Your cart is empty."}
              </p>
            )}
            {items.map((item) => (
              <div className="citem" key={item.slug}>
                <div>
                  <b>{item.name}</b>
                  <br />
                  <small>{item.price}</small>
                </div>
                <button
                  className="linkbtn"
                  onClick={() => change(item.slug, 0)}
                >
                  {german ? "Entfernen" : "Remove"}
                  <span className="sr-only"> {item.name}</span>
                </button>
                <div className="qty">
                  <button
                    aria-label={
                      german
                        ? `Ein Stück weniger: ${item.name}`
                        : `One fewer ${item.name}`
                    }
                    onClick={() => change(item.slug, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    aria-label={
                      german
                        ? `Ein Stück mehr: ${item.name}`
                        : `One more ${item.name}`
                    }
                    onClick={() =>
                      change(item.slug, Math.min(99, item.quantity + 1))
                    }
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="drawer__f">
            {items.length > 0 && (
              <Link
                className="btn btn--ink"
                href={localizedHref(
                  contactPath("product", { cart: "1", product: items[0].slug }),
                  locale,
                )}
                onClick={() => drawer.current?.close()}
              >
                {german ? "Bestellanfrage senden" : "Send order request"}
              </Link>
            )}
          </div>
        </dialog>
        <p
          role="status"
          aria-live="polite"
          className={announcement ? "toast" : "sr-only"}
        >
          {announcement}
        </p>
      </Cart.Provider>
    </SiteLocale.Provider>
  );
}

interface Navigation extends MenuLink {
  children?: MenuLink[] | null;
}

function LanguageSwitch({
  locale,
  pathname,
}: {
  locale: WebsiteLocale;
  pathname: string;
}) {
  const [sliding, setSliding] = useState(false);
  const pending = useRef<number>(undefined);
  const alternate = locale === "de" ? "en" : "de";
  const query = useSearchParams().toString();
  const href = localizedPath(pathname, alternate) + (query ? "?" + query : "");
  const selected = sliding ? alternate : locale;

  useEffect(() => {
    const restore = (event: PageTransitionEvent) => {
      if (!event.persisted) return;
      window.clearTimeout(pending.current);
      pending.current = undefined;
      setSliding(false);
    };
    window.addEventListener("pageshow", restore);
    return () => {
      window.clearTimeout(pending.current);
      window.removeEventListener("pageshow", restore);
    };
  }, []);

  // Navigate to the target document so the HTML language matches the content.
  return (
    <>
      {/* <a
        className="group flex min-h-11 shrink-0 items-center rounded-full"
        href={href}
        lang={alternate}
        hrefLang={alternate}
        aria-label={alternate === "de" ? "Deutsch" : "English"}
        data-locale={selected}
        onClick={(event) => {
          if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.altKey ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          event.preventDefault();
          if (pending.current !== undefined) return;
          const destination = event.currentTarget.href;
          setSliding(true);
          pending.current = window.setTimeout(
            () => window.location.assign(destination),
            180,
          );
        }}
      >
        <span
          aria-hidden="true"
          className="relative isolate grid w-14 grid-cols-2 rounded-full bg-cooperion-grey p-0.5 text-center text-[10px] leading-6 font-bold ring-1 ring-cooperion-mist ring-inset group-hover:ring-cooperion-muted sm:w-17 sm:text-xs"
        >
          <span className="absolute inset-y-0.5 left-0.5 -z-10 w-[calc(50%-2px)] rounded-full bg-cooperion-ink group-data-[locale=de]:translate-x-full motion-safe:transition-transform motion-safe:duration-180 motion-safe:ease-out" />
          <span className="text-cooperion-muted group-data-[locale=en]:text-white">
            EN
          </span>
          <span className="text-cooperion-muted group-data-[locale=de]:text-white">
            DE
          </span>
        </span>
      </a> */}
    </>
  );
}

export function Header({
  siteName,
  logo,
  navigation,
  actions,
}: {
  siteName: string;
  logo?: Media | null;
  navigation: Navigation[];
  actions: MenuLink[];
}) {
  const locale = useSiteLocale();
  const german = locale === "de";
  const pathname = withoutLocale(usePathname());
  const [menuPath, setMenuPath] = useState<string>();
  const open = menuPath === pathname;
  const button = useRef<HTMLButtonElement>(null);
  const cart = useCart();
  const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);
  const links = navigation.filter(
    (link) => link.visible && safeLink(link.destination),
  );
  const toLink = (entry: MenuLink, className?: string) => {
    const href = safeLink(entry.destination);
    return (
      href && (
        <Link
          key={href}
          href={localizedHref(href, locale)}
          className={className}
          aria-current={withoutLocale(href) === pathname ? "page" : undefined}
          onClick={() => setMenuPath(undefined)}
        >
          {entry.label}
        </Link>
      )
    );
  };
  return (
    <header
      className="hdr"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setMenuPath(undefined);
          button.current?.focus();
        }
      }}
    >
      <div className="mx-auto max-w-site px-gutter min-[1151px]:max-[1200px]:px-6 hdr__in">
        <Link
          className="logo shrink-0"
          href={localizedPath("/", locale)}
          aria-label={german ? `${siteName} Startseite` : `${siteName} home`}
        >
          <Image
            src={mediaPath(logo) || "/brand/logo.webp"}
            alt={siteName}
            width={logo?.width || 640}
            height={logo?.height || 159}
            preload
          />
        </Link>
        <nav
          aria-label={german ? "Hauptnavigation" : "Main navigation"}
          className="nav"
        >
          <ul className="flex list-none">
            {links.map((link) => (
              <li key={link.destination}>
                {link.children?.some((item) => item.visible) ? (
                  <details className="nav-group">
                    <summary>{link.label}</summary>
                    <ul>
                      {[
                        link,
                        ...link.children.filter((item) => item.visible),
                      ].map((item) => (
                        <li key={item.destination}>{toLink(item)}</li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  toLink(link)
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="hdr__act">
          <LanguageSwitch locale={locale} pathname={pathname} />
          <button
            className="iconbtn"
            aria-label={
              german
                ? count
                  ? `Warenkorb öffnen, ${count} Artikel`
                  : "Warenkorb öffnen"
                : count
                  ? `Open cart, ${count} items`
                  : "Open cart"
            }
            onClick={cart.open}
          >
            <ShoppingCart size={21} strokeWidth={1.75} />
            {count > 0 && (
              <span aria-hidden className="cartn">
                {count}
              </span>
            )}
          </button>
          {actions
            .filter((action) => action.visible)
            .map((action, index) =>
              toLink(
                action,
                index
                  ? "btn btn--ink btn--sm px-2! hdr__cta"
                  : "btn btn--line btn--sm px-2! hdr__cta2",
              ),
            )}
          <button
            ref={button}
            className="iconbtn burger"
            aria-label={
              german
                ? open
                  ? "Menü schließen"
                  : "Menü öffnen"
                : open
                  ? "Close menu"
                  : "Open menu"
            }
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setMenuPath(open ? undefined : pathname)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        <nav
          className={"mobnav" + (open ? " is-open" : "")}
          id="mobile-navigation"
          aria-label={german ? "Mobiles Menü" : "Mobile navigation"}
          hidden={!open}
        >
          <Link
            href={localizedPath("/", locale)}
            onClick={() => setMenuPath(undefined)}
          >
            {german ? "Startseite" : "Home"}
          </Link>
          {links
            .flatMap((link) => [
              link,
              ...(link.children?.filter((item) => item.visible) ?? []),
            ])
            .map((link) => toLink(link))}
          {actions
            .filter((action) => action.visible)
            .map((action) => toLink(action, "btn btn--ink"))}
        </nav>
      </div>
    </header>
  );
}
