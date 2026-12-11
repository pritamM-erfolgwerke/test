"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Search, X } from "lucide-react";
import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type { Member, Product } from "@/lib/content-types";
import { localizedHref, localizedPath, type WebsiteLocale } from "@/lib/locale";
import { contactPath, mediaPath, safeLink } from "@/lib/urls";
import { areaNames, CatalogArt } from "./catalog-art";
import { useCart, useSiteLocale } from "./site-chrome";

const matches = (filter: string, ...values: (string | null | undefined)[]) =>
  values.join(" ").toLowerCase().includes(filter.trim().toLowerCase());
const split = (value?: string | null) =>
  value?.split("|").filter(Boolean) ?? [];
const distinct = (values: (string | null | undefined)[]) =>
  [...new Set(values.filter((value): value is string => !!value))].sort();
const DirectoryQuery = createContext({ q: "", setQ: (_value: string) => {} });
const areaOptions: Record<WebsiteLocale, Record<string, string>> = {
  en: areaNames,
  de: {
    digital: "Digitales & KI",
    cooperative: "Genossenschaftliche Lösungen",
    energy: "Energie & saubere Kraftstoffe",
    advisory: "Beratung",
  },
};
const germanRegions: Record<string, string> = {
  "North America": "Nordamerika",
  Europe: "Europa",
  "Latin America": "Lateinamerika",
  Africa: "Afrika",
  "Asia-Pacific": "Asien-Pazifik",
};

export function DirectorySearchProvider({ children }: { children: ReactNode }) {
  const [q, setQ] = useState("");
  return (
    <DirectoryQuery.Provider value={{ q, setQ }}>
      {children}
    </DirectoryQuery.Provider>
  );
}

export function DirectorySearch({ area }: { area?: string }) {
  const german = useSiteLocale() === "de";
  const id = useId();
  const { q, setQ } = useContext(DirectoryQuery);
  const products = area === "products";
  const label = products
    ? german
      ? "Produkte suchen"
      : "Search products"
    : german
      ? "Mitglieder suchen"
      : "Search members";
  const placeholder = products
    ? german
      ? "Produkte oder Anbieter suchen"
      : "Search products or makers"
    : german
      ? "Nach Name oder Land suchen"
      : "Search by name or country";
  return (
    <div className="search" role="search">
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <Search size={20} aria-hidden="true" />
      <input
        id={id}
        type="search"
        placeholder={placeholder}
        value={q}
        onChange={(event) => setQ(event.target.value)}
      />
    </div>
  );
}

function Select({
  label,
  all,
  value,
  setValue,
  options,
}: {
  label: string;
  all: string;
  value: string;
  setValue: (value: string) => void;
  options: [string, string][];
}) {
  const id = useId();
  return (
    <>
      <label className="sr-only" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      >
        <option value="">{all}</option>
        {options.map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
    </>
  );
}

function Details({
  title,
  art,
  children,
  onClose,
}: {
  title: string;
  art: ReactNode;
  children: ReactNode;
  onClose: () => void;
}) {
  const german = useSiteLocale() === "de";
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    dialog.current?.showModal();
  }, []);
  return (
    <dialog
      className="modal"
      ref={dialog}
      aria-labelledby={id}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
    >
      <div className="modal__box">
        <button
          className="iconbtn modal__x"
          type="button"
          aria-label={german ? "Details schließen" : "Close details"}
          onClick={() => dialog.current?.close()}
        >
          <X size={20} />
        </button>
        {art}
        <div className="modal__in">
          <h2 className="text-section-title" id={id}>
            {title}
          </h2>
          {children}
        </div>
      </div>
    </dialog>
  );
}

function ProductAction({
  product,
  close,
}: {
  product: Product;
  close?: () => void;
}) {
  const locale = useSiteLocale();
  const german = locale === "de";
  const cart = useCart();
  if (product.priceLabel?.startsWith("$"))
    return (
      <button
        type="button"
        className="btn btn--ink btn--sm"
        onClick={() => {
          cart.add(product);
          close?.();
        }}
      >
        {german ? "In den Warenkorb" : "Add to cart"}
      </button>
    );
  return (
    <Link
      className="btn btn--line btn--sm"
      href={localizedHref(
        contactPath("product", { product: product.slug }),
        locale,
      )}
      onClick={close}
    >
      {product.ctaLabel ||
        (german ? "Informationen anfragen" : "Request information")}
    </Link>
  );
}

export function ProductDirectory({
  products,
  featured = false,
  initialMember = "",
}: {
  products: Product[];
  featured?: boolean;
  initialMember?: string;
}) {
  const locale = useSiteLocale();
  const german = locale === "de";
  const memberPage = localizedPath("/members", locale);
  const madeBy = german ? "Anbieter" : "Made by";
  const { q } = useContext(DirectoryQuery);
  const [category, setCategory] = useState("");
  const [area, setArea] = useState("");
  const [member, setMember] = useState(initialMember);
  const [current, setCurrent] = useState<Product>();
  const categories = [
    ...new Map(
      products.flatMap((product) =>
        product.category
          ? [[product.category.slug, product.category.name] as const]
          : [],
      ),
    ).entries(),
  ];
  const results = products.filter(
    (product) =>
      matches(q, product.name, product.description, product.member?.name) &&
      (!category || product.category?.slug === category) &&
      (!area || product.area === area) &&
      (!member || product.member?.slug === member),
  );

  function ProductInfo({ product }: { product: Product }) {
    return (
      <div>
        <h3>{product.name}</h3>
        {product.description && <p>{product.description}</p>}
        <p className="meta flex-wrap">
          {product.category && (
            <span className="tag">{product.category.name}</span>
          )}
          {product.areaLabel && <span>{product.areaLabel}</span>}
          {product.member?.visible && (
            <span>
              {madeBy}{" "}
              <Link href={memberPage + "#" + product.member.slug}>
                {product.member.name}
              </Link>
            </span>
          )}
        </p>
      </div>
    );
  }
  const controls = (product: Product) => (
    <span className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        className="linkbtn"
        onClick={() => setCurrent(product)}
        aria-label={(german ? "Details zu " : "Details about ") + product.name}
      >
        Details
      </button>
      <ProductAction product={product} />
    </span>
  );
  return (
    <>
      {!featured && (
        <>
          <div
            className="filters directory-filters"
            aria-label={german ? "Produkte filtern" : "Filter products"}
          >
            <Select
              label={german ? "Kategorie" : "Category"}
              all={german ? "Alle Kategorien" : "All categories"}
              value={category}
              setValue={setCategory}
              options={categories}
            />
            <Select
              label={german ? "Lösungsbereich" : "Solution area"}
              all={german ? "Alle Lösungsbereiche" : "All solution areas"}
              value={area}
              setValue={setArea}
              options={Object.entries(areaOptions[locale])}
            />
            {member && (
              <button
                className="btn btn--line btn--sm"
                onClick={() => setMember("")}
              >
                {products.find((product) => product.member?.slug === member)
                  ?.member?.name ||
                  (german ? "Mitgliederfilter" : "Member filter")}{" "}
                ×
              </button>
            )}
            <span className="count" aria-live="polite">
              {german
                ? `${results.length} von ${products.length} Produkten`
                : `Showing ${results.length} of ${products.length} products`}
            </span>
          </div>
        </>
      )}
      {!results.length && (
        <p className="text-cooperion-muted py-8">
          {featured
            ? german
              ? "Zurzeit sind keine ausgewählten Produkte verfügbar."
              : "No featured products are currently available."
            : german
              ? "Keine Produkte entsprechen Ihrer Suche."
              : "No products match your search."}
        </p>
      )}
      {featured ? (
        <div className="cards">
          {results.map((product) => (
            <article key={product.slug} className="card prod">
              <CatalogArt
                className="pic"
                area={product.area}
                image={product.image}
                label={product.name}
              />
              <div className="card__in p-4">
                <ProductInfo product={product} />
                <p>{product.priceLabel}</p>
                {controls(product)}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <ul className="dlist">
          {results.map((product) => (
            <li key={product.slug} className="drow prod">
              <CatalogArt
                className="logo-box"
                area={product.area}
                image={product.image}
                label={product.name}
              />
              <ProductInfo product={product} />
              <div className="drow__act">
                <b>{product.priceLabel}</b>
                {controls(product)}
              </div>
            </li>
          ))}
        </ul>
      )}
      {current && (
        <Details
          title={current.name}
          art={
            <CatalogArt
              className="modal__pic"
              area={current.area}
              image={current.image}
              label={current.name}
            />
          }
          onClose={() => setCurrent(undefined)}
        >
          <p className="text-small">{current.details || current.description}</p>
          {current.member?.visible && (
            <p>
              {madeBy}{" "}
              <Link href={memberPage + "#" + current.member.slug}>
                {current.member.name}
              </Link>
            </p>
          )}
          {current.priceLabel && (
            <p>
              <strong>{current.priceLabel}</strong>
            </p>
          )}
          <div className="catalog-gallery">
            {(current.gallery ?? []).map((image) => {
              const source = mediaPath(image);
              return (
                source && (
                  <Image
                    key={source}
                    src={source}
                    alt={image.alternativeText || current.name}
                    width={100}
                    height={80}
                  />
                )
              );
            })}
          </div>
          {(current.downloads ?? []).map((file) => {
            const path = mediaPath(file);
            return (
              path && (
                <a key={path} href={path} download>
                  {file.name ?? (german ? "PDF herunterladen" : "Download PDF")}
                </a>
              )
            );
          })}
          <ProductAction
            product={current}
            close={() => setCurrent(undefined)}
          />
          <Link
            href={localizedHref(
              contactPath("product", { product: current.slug }),
              locale,
            )}
            onClick={() => setCurrent(undefined)}
          >
            {german ? "Produkt anfragen" : "Ask about this product"}
          </Link>
        </Details>
      )}
    </>
  );
}

const memberTypes: Record<WebsiteLocale, [string, string][]> = {
  en: [
    ["cooperative", "Cooperatives"],
    ["employee-owned", "Employee-owned"],
    ["company", "Independent companies"],
  ],
  de: [
    ["cooperative", "Genossenschaften"],
    ["employee-owned", "Unternehmen in Mitarbeiterhand"],
    ["company", "Unabhängige Unternehmen"],
  ],
};
export function MemberDirectory({
  members,
  products,
  initialRegion = "",
}: {
  members: Member[];
  products: Product[];
  initialRegion?: string;
}) {
  const locale = useSiteLocale();
  const german = locale === "de";
  const regionName = (region?: string | null) =>
    german && region ? (germanRegions[region] ?? region) : region;
  const { q } = useContext(DirectoryQuery);
  const [type, setType] = useState("");
  const [area, setArea] = useState("");
  const [expertise, setExpertise] = useState("");
  const [region, setRegion] = useState(initialRegion);
  const [current, setCurrent] = useState<Member>();
  const options = (values: (string | null | undefined)[]): [string, string][] =>
    distinct(values).map((value) => [value, value]);
  const results = members.filter(
    (member) =>
      matches(
        q,
        member.name,
        member.description,
        regionName(member.region),
        member.location,
        member.expertise,
      ) &&
      (!type || member.typeKey === type) &&
      (!area || split(member.areaKeys).includes(area)) &&
      (!expertise || split(member.expertise).includes(expertise)) &&
      (!region || member.region === region),
  );
  const hasProducts = (member: Member) =>
    products.filter((product) => product.member?.slug === member.slug).length;
  const productLink = (member: Member) =>
    localizedPath("/products", locale) +
    "?" +
    new URLSearchParams({ member: member.slug });
  const regions = distinct([
    ...members.map((member) => member.region),
    initialRegion,
  ]);
  return (
    <>
      <div
        className="filters directory-filters"
        aria-label={german ? "Mitglieder filtern" : "Filter members"}
      >
        <Select
          label={german ? "Art" : "Type"}
          all={german ? "Alle Arten" : "All types"}
          value={type}
          setValue={setType}
          options={memberTypes[locale]}
        />
        <Select
          label={german ? "Lösungsbereich" : "Solution area"}
          all={german ? "Alle Lösungsbereiche" : "All solution areas"}
          value={area}
          setValue={setArea}
          options={Object.entries(areaOptions[locale])}
        />
        <Select
          label={german ? "Fachgebiet" : "Expertise"}
          all={german ? "Alle Fachgebiete" : "All expertise"}
          value={expertise}
          setValue={setExpertise}
          options={options(
            members.flatMap((member) => split(member.expertise)),
          )}
        />
        <Select
          label="Region"
          all={german ? "Alle Regionen" : "All regions"}
          value={region}
          setValue={setRegion}
          options={regions.map((value) => [value, regionName(value) || value])}
        />
        <span className="count" aria-live="polite">
          {german
            ? `${results.length} von ${members.length} Mitgliedern`
            : `Showing ${results.length} of ${members.length} members`}
        </span>
      </div>
      {!results.length && (
        <p className="text-cooperion-muted py-8">
          {german
            ? "Keine Mitglieder entsprechen Ihrer Suche."
            : "No members match your search."}
        </p>
      )}
      <ul className="dlist">
        {results.map((member) => (
          <li key={member.slug} className="drow mem" id={member.slug}>
            <CatalogArt
              className="logo-box"
              area={split(member.areaKeys)[0]}
              label={member.name}
              image={member.image}
              marker={member.initials || member.name[0]}
            />
            <div>
              <h3>{member.name}</h3>
              <p>{member.description}</p>
              <p className="meta flex-wrap">
                <MapPin size={15} aria-hidden="true" />
                {[member.location, regionName(member.region)]
                  .filter(Boolean)
                  .join(" · ")}
              </p>
              <p className="meta flex-wrap">
                {split(member.expertise).map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </p>
            </div>
            <div className="drow__act">
              {hasProducts(member) > 0 && (
                <Link
                  className="btn btn--line btn--sm"
                  href={productLink(member)}
                >
                  {hasProducts(member)}{" "}
                  {hasProducts(member) === 1
                    ? german
                      ? "Produkt"
                      : "product"
                    : german
                      ? "Produkte"
                      : "products"}
                </Link>
              )}
              <button
                className="linkbtn"
                onClick={() => setCurrent(member)}
                aria-label={
                  (german ? "Profil von " : "Profile for ") + member.name
                }
              >
                {german ? "Profil" : "Profile"}
              </button>
            </div>
          </li>
        ))}
      </ul>
      {current && (
        <Details
          title={current.name}
          art={
            <CatalogArt
              className="modal__pic"
              area={split(current.areaKeys)[0]}
              label={current.name}
              image={current.image}
            />
          }
          onClose={() => setCurrent(undefined)}
        >
          <p>
            {[current.organizationType, regionName(current.region)]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <p className="text-small">{current.location}</p>
          <p>{current.description}</p>
          {current.areaNames && (
            <p>
              {german ? "Lösungsbereiche" : "Solution areas"}:{" "}
              {current.areaNames}
            </p>
          )}
          {safeLink(current.website) && (
            <a href={safeLink(current.website)}>
              {german
                ? "Website des Mitglieds besuchen"
                : "Visit member website"}
            </a>
          )}
          {hasProducts(current) > 0 && (
            <Link
              href={productLink(current)}
              onClick={() => setCurrent(undefined)}
            >
              {german ? "Produkte ansehen" : "See products"}
            </Link>
          )}
        </Details>
      )}
    </>
  );
}
