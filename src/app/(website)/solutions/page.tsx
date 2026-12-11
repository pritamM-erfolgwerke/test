import { CmsSections, CmsFigure, CmsLink } from "@/components/cms-content";
import { getPublicPage, pageMetadata } from "@/lib/public-page";
import Link from "next/link";
import { CatalogArt } from "@/components/catalog-art";
import { safeLink } from "@/lib/urls";
import { type Solution } from "@/lib/content-types";
import { localizedHref, type WebsiteLocale } from "@/lib/locale";

export const generateMetadata = () => pageMetadata("solutions");

export default async function SolutionsPage() {
  const data = await getPublicPage("solutions");
  if (!data) return null;
  const { page, solutions, locale } = data;
  const german = locale === "de";

  return (
    <main id="main" data-page="solutions">
      <CmsSections
        sections={page.sections}
        views={{
          // Solutions hero
          "section-1": ({ text, field }) => (
            <section className="phead">
              <div className="mx-auto max-w-site px-gutter">
                <div className="hero">
                  <div>
                    <h1 className="text-hero">{text("item-1")}</h1>
                    <p className="lead">{text("item-2")}</p>
                  </div>
                  <CmsFigure
                    className="pic [--c:#0056A8] [--ar:4/3]"
                    field={field("item-3")}
                    fallback={
                      <>
                        <svg
                          className="arcs"
                          viewBox="0 0 500 500"
                          preserveAspectRatio="xMaxYMax meet"
                          aria-hidden="true"
                        >
                          <circle cx="500" cy="500" r="500.0" fill="#2E74B8" />
                          <circle cx="500" cy="500" r="366.7" fill="#669ACB" />
                          <circle cx="500" cy="500" r="233.3" fill="#9EBFDE" />
                        </svg>
                        <span className="cap">{text("item-4")}</span>
                      </>
                    }
                  />
                </div>
              </div>
            </section>
          ),
          // Solution areas
          "section-2": ({ text, field }) => (
            <div className="mx-auto max-w-site px-gutter">
              <nav
                className="sectors [border-top:0]"
                aria-label={german ? "Lösungsbereiche" : "Solution areas"}
              >
                <CmsLink
                  className="sector [--c:#C60078] [--k:#C60078]"
                  field={field("item-1")}
                >
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="4" y="5" width="16" height="11" rx="1.5" />
                    <path d="M2 19h20" />
                    <path d="M9.5 10.5h5" />
                  </svg>
                  <b>{text("item-2")}</b>
                  <i />
                </CmsLink>
                <CmsLink
                  className="sector [--c:#0056A8] [--k:#0056A8]"
                  field={field("item-3")}
                >
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="8" cy="12" r="5" />
                    <circle cx="16" cy="12" r="5" />
                  </svg>
                  <b>{text("item-4")}</b>
                  <i />
                </CmsLink>
                <CmsLink
                  className="sector [--c:#28B8EB] [--k:#006F9C]"
                  field={field("item-5")}
                >
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M13 3 5 13.5h6L10 21l8-10.5h-6z" />
                  </svg>
                  <b>{text("item-6")}</b>
                  <i />
                </CmsLink>
                <CmsLink
                  className="sector [--c:#FF7900] [--k:#B84F00]"
                  field={field("item-7")}
                >
                  <svg
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="m15.5 8.5-2 5-5 2 2-5z" />
                  </svg>
                  <b>{text("item-8")}</b>
                  <i />
                </CmsLink>
              </nav>
            </div>
          ),
          // Shared challenges
          "section-3": ({ text }) => (
            <section className="py-section">
              <div className="mx-auto max-w-site px-gutter row" id="challenge">
                <div>
                  <h2 className="text-section-title">{text("item-1")}</h2>
                  <p className="lead">{text("item-2")}</p>
                </div>
                <div className="bgrid grid-cols-1">
                  <div className="[border:1px_solid_var(--color-cooperion-rule)]">
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 5h16v11H9l-5 4z" />
                    </svg>
                    <div>
                      <h3 className="text-card-title">{text("item-3")}</h3>
                      <p>{text("item-4")}</p>
                    </div>
                  </div>
                  <div className="[border:1px_solid_var(--color-cooperion-rule)]">
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="9" cy="8" r="3" />
                      <path d="M3.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
                      <circle cx="16.5" cy="9" r="2.5" />
                      <path d="M15.6 13.6c.3-.1.6-.1.9-.1 2.5 0 4.5 2 4.5 4.5" />
                    </svg>
                    <div>
                      <h3 className="text-card-title">{text("item-5")}</h3>
                      <p>{text("item-6")}</p>
                    </div>
                  </div>
                  <div className="[border:1px_solid_var(--color-cooperion-rule)]">
                    <svg
                      width="36"
                      height="36"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="8" cy="12" r="5" />
                      <circle cx="16" cy="12" r="5" />
                    </svg>
                    <div>
                      <h3 className="text-card-title">{text("item-7")}</h3>
                      <p>{text("item-8")}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          ),
          // Digital and AI
          digital: ({ text, field }) => (
            <section className="py-section" id="digital">
              <div className="mx-auto max-w-site px-gutter">
                <div className="flex justify-between items-end gap-5 flex-wrap mb-8">
                  <div>
                    <p className="meta mb-2.5">
                      <span className="dot [--c:#C60078]" />
                      {text("item-1")}
                    </p>
                    <h2 className="text-section-title">{text("item-2")}</h2>
                    <p className="lead mt-2.5">{text("item-3")}</p>
                  </div>
                  <CmsLink
                    className="btn btn--line btn--sm"
                    field={field("item-4")}
                  >
                    {text("item-5")}
                  </CmsLink>
                </div>
                <SolutionOffers
                  locale={locale}
                  solutions={solutions.filter(
                    (solution) => solution.area === "digital",
                  )}
                />
              </div>
            </section>
          ),
          // Cooperative solutions
          cooperative: ({ text, field }) => (
            <section className="py-section bg-cooperion-grey" id="cooperative">
              <div className="mx-auto max-w-site px-gutter">
                <div className="flex justify-between items-end gap-5 flex-wrap mb-8">
                  <div>
                    <p className="meta mb-2.5">
                      <span className="dot [--c:#0056A8]" />
                      {text("item-1")}
                    </p>
                    <h2 className="text-section-title">{text("item-2")}</h2>
                    <p className="lead mt-2.5">{text("item-3")}</p>
                  </div>
                  <CmsLink
                    className="btn btn--line btn--sm"
                    field={field("item-4")}
                  >
                    {text("item-5")}
                  </CmsLink>
                </div>
                <SolutionOffers
                  locale={locale}
                  solutions={solutions.filter(
                    (solution) => solution.area === "cooperative",
                  )}
                />
              </div>
            </section>
          ),
          // Energy and clean fuels
          energy: ({ text, field }) => (
            <section className="py-section" id="energy">
              <div className="mx-auto max-w-site px-gutter">
                <div className="flex justify-between items-end gap-5 flex-wrap mb-8">
                  <div>
                    <p className="meta mb-2.5">
                      <span className="dot [--c:#28B8EB]" />
                      {text("item-1")}
                    </p>
                    <h2 className="text-section-title">{text("item-2")}</h2>
                    <p className="lead mt-2.5">{text("item-3")}</p>
                  </div>
                  <CmsLink
                    className="btn btn--line btn--sm"
                    field={field("item-4")}
                  >
                    {text("item-5")}
                  </CmsLink>
                </div>
                <SolutionOffers
                  locale={locale}
                  solutions={solutions.filter(
                    (solution) => solution.area === "energy",
                  )}
                />
              </div>
            </section>
          ),
          // Advisory
          advisory: ({ text, field }) => (
            <section className="py-section bg-cooperion-grey" id="advisory">
              <div className="mx-auto max-w-site px-gutter">
                <div className="flex justify-between items-end gap-5 flex-wrap mb-8">
                  <div>
                    <p className="meta mb-2.5">
                      <span className="dot [--c:#FF7900]" />
                      {text("item-1")}
                    </p>
                    <h2 className="text-section-title">{text("item-2")}</h2>
                    <p className="lead mt-2.5">{text("item-3")}</p>
                  </div>
                  <CmsLink
                    className="btn btn--line btn--sm"
                    field={field("item-4")}
                  >
                    {text("item-5")}
                  </CmsLink>
                </div>
                <SolutionOffers
                  locale={locale}
                  solutions={solutions.filter(
                    (solution) => solution.area === "advisory",
                  )}
                />
              </div>
            </section>
          ),
          // Cooperative services
          services: ({ text, field }) => (
            <section className="py-section bg-cooperion-paper" id="services">
              <div className="mx-auto max-w-site px-gutter">
                <div className="asym mb-9">
                  <h2 className="text-section-title">{text("item-1")}</h2>
                  <p className="lead">{text("item-2")}</p>
                </div>
                <div className="svcs">
                  <article className="svc" id="networks">
                    <span className="svc__ic [background:#0056A8] [color:#FFFFFF]">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="9" cy="8" r="3" />
                        <path d="M3.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
                        <circle cx="16.5" cy="9" r="2.5" />
                        <path d="M15.6 13.6c.3-.1.6-.1.9-.1 2.5 0 4.5 2 4.5 4.5" />
                      </svg>
                    </span>
                    <h3 className="text-card-title">{text("item-3")}</h3>
                    <p>{text("item-4")}</p>
                    <details className="group">
                      <summary className="linkbtn cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">
                          {german ? "Mehr erfahren" : "Learn more"}
                        </span>
                        <span className="hidden group-open:inline">
                          {german ? "Weniger anzeigen" : "Show less"}
                        </span>
                      </summary>
                      <ul className="ticks text-small">
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-5")}</span>
                        </li>
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-6")}</span>
                        </li>
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-7")}</span>
                        </li>
                      </ul>
                    </details>
                    <div className="svc__f">
                      <CmsLink className="more" field={field("item-8")}>
                        {text("item-9")}
                      </CmsLink>
                    </div>
                  </article>
                  <article className="svc" id="sustainable">
                    <span className="svc__ic [background:#28B8EB] [color:#001631]">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z" />
                        <path d="M5 19l8-8" />
                      </svg>
                    </span>
                    <h3 className="text-card-title">{text("item-10")}</h3>
                    <p>{text("item-11")}</p>
                    <details className="group">
                      <summary className="linkbtn cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">
                          {german ? "Mehr erfahren" : "Learn more"}
                        </span>
                        <span className="hidden group-open:inline">
                          {german ? "Weniger anzeigen" : "Show less"}
                        </span>
                      </summary>
                      <ul className="ticks text-small">
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-12")}</span>
                        </li>
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-13")}</span>
                        </li>
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-14")}</span>
                        </li>
                      </ul>
                    </details>
                    <div className="svc__f">
                      <CmsLink className="more" field={field("item-15")}>
                        {text("item-16")}
                      </CmsLink>
                    </div>
                  </article>
                  <article className="svc" id="digital-coop">
                    <span className="svc__ic [background:#C60078] [color:#FFFFFF]">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="4" y="5" width="16" height="11" rx="1.5" />
                        <path d="M2 19h20" />
                        <path d="M9.5 10.5h5" />
                      </svg>
                    </span>
                    <h3 className="text-card-title">{text("item-17")}</h3>
                    <p>{text("item-18")}</p>
                    <details className="group">
                      <summary className="linkbtn cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">
                          {german ? "Mehr erfahren" : "Learn more"}
                        </span>
                        <span className="hidden group-open:inline">
                          {german ? "Weniger anzeigen" : "Show less"}
                        </span>
                      </summary>
                      <ul className="ticks text-small">
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-19")}</span>
                        </li>
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-20")}</span>
                        </li>
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-21")}</span>
                        </li>
                      </ul>
                    </details>
                    <div className="svc__f">
                      <CmsLink className="more" field={field("item-22")}>
                        {text("item-23")}
                      </CmsLink>
                    </div>
                  </article>
                  <article className="svc" id="shared">
                    <span className="svc__ic [background:#FF7900] [color:#001631]">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M12 3l9 5-9 5-9-5z" />
                        <path d="M3 12l9 5 9-5" />
                        <path d="M3 16l9 5 9-5" />
                      </svg>
                    </span>
                    <h3 className="text-card-title">{text("item-24")}</h3>
                    <p>{text("item-25")}</p>
                    <details className="group">
                      <summary className="linkbtn cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">
                          {german ? "Mehr erfahren" : "Learn more"}
                        </span>
                        <span className="hidden group-open:inline">
                          {german ? "Weniger anzeigen" : "Show less"}
                        </span>
                      </summary>
                      <ul className="ticks text-small">
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-26")}</span>
                        </li>
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-27")}</span>
                        </li>
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-28")}</span>
                        </li>
                      </ul>
                    </details>
                    <div className="svc__f">
                      <CmsLink className="more" field={field("item-29")}>
                        {text("item-30")}
                      </CmsLink>
                    </div>
                  </article>
                  <article className="svc" id="exchange">
                    <span className="svc__ic [background:#FFB900] [color:#001631]">
                      <svg
                        width="28"
                        height="28"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M3 12h18" />
                        <path d="M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
                      </svg>
                    </span>
                    <h3 className="text-card-title">{text("item-31")}</h3>
                    <p>{text("item-32")}</p>
                    <details className="group">
                      <summary className="linkbtn cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="group-open:hidden">
                          {german ? "Mehr erfahren" : "Learn more"}
                        </span>
                        <span className="hidden group-open:inline">
                          {german ? "Weniger anzeigen" : "Show less"}
                        </span>
                      </summary>
                      <ul className="ticks text-small">
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-33")}</span>
                        </li>
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-34")}</span>
                        </li>
                        <li>
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M5 12.5l4.5 4.5L19 7.5" />
                          </svg>
                          <span>{text("item-35")}</span>
                        </li>
                      </ul>
                    </details>
                    <div className="svc__f">
                      <CmsLink className="more" field={field("item-36")}>
                        {text("item-37")}
                      </CmsLink>
                    </div>
                  </article>
                </div>
              </div>
            </section>
          ),
          // Quote
          "section-9": ({ text }) => (
            <section className="py-section quote">
              <div className="mx-auto max-w-site px-gutter">
                <blockquote>{text("item-1")}</blockquote>
                <p>{text("item-2")}</p>
              </div>
            </section>
          ),
          // How it works
          how: ({ text }) => (
            <section className="py-section" id="how">
              <div className="mx-auto max-w-site px-gutter">
                <h2 className="text-section-title mb-9">{text("item-1")}</h2>
                <div className="igrid">
                  <div>
                    <svg
                      width="44"
                      height="44"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="1.5" />
                      <path d="m4 7 8 6 8-6" />
                    </svg>
                    <h3 className="text-card-title">{text("item-2")}</h3>
                    <p>{text("item-3")}</p>
                  </div>
                  <div>
                    <svg
                      width="44"
                      height="44"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="5" r="2.2" />
                      <circle cx="5" cy="18" r="2.2" />
                      <circle cx="19" cy="18" r="2.2" />
                      <path d="M10.9 6.9 6.1 16M13.1 6.9 17.9 16M7.2 18h9.6" />
                    </svg>
                    <h3 className="text-card-title">{text("item-4")}</h3>
                    <p>{text("item-5")}</p>
                  </div>
                  <div>
                    <svg
                      width="44"
                      height="44"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                    <h3 className="text-card-title">{text("item-6")}</h3>
                    <p>{text("item-7")}</p>
                  </div>
                </div>
                <p className="text-note text-cooperion-muted mt-8">
                  {text("item-8")}
                </p>
              </div>
            </section>
          ),
          // Request a solution
          "section-11": ({ text, field }) => (
            <section className="py-section dark dark--cta">
              <svg
                className="arcs"
                viewBox="0 0 500 500"
                preserveAspectRatio="xMaxYMax meet"
                aria-hidden="true"
              >
                <circle cx="500" cy="500" r="500.0" fill="#C60078" />
                <circle cx="500" cy="500" r="420.0" fill="#FF7900" />
                <circle cx="500" cy="500" r="340.0" fill="#FFB900" />
                <circle cx="500" cy="500" r="260.0" fill="#28B8EB" />
                <circle cx="500" cy="500" r="180.0" fill="#0056A8" />
              </svg>
              <div className="mx-auto max-w-site px-gutter">
                <div className="dark__txt">
                  <h2 className="text-section-title">{text("item-1")}</h2>
                  <p className="mt-3">{text("item-2")}</p>
                  <div className="btns">
                    <CmsLink className="btn btn--gold" field={field("item-3")}>
                      {text("item-4")}
                    </CmsLink>
                  </div>
                </div>
              </div>
            </section>
          ),
        }}
      />
    </main>
  );
}

function SolutionOffers({
  solutions,
  locale,
}: {
  solutions: Solution[];
  locale: WebsiteLocale;
}) {
  if (!solutions.length)
    return (
      <p className="text-cooperion-muted">
        {locale === "de"
          ? "In diesem Bereich sind keine Angebote veröffentlicht."
          : "No published offers in this area."}
      </p>
    );

  return (
    <div className="plain">
      {solutions.map((solution) => {
        const href = safeLink(solution.ctaDestination);
        return (
          <article key={solution.slug}>
            <CatalogArt
              className="pic aspect-[16/10]"
              area={solution.area}
              image={solution.image}
              label={solution.name}
            />
            <h3 className="text-card-title">{solution.name}</h3>
            <p className="mb-2.5 text-small">{solution.description}</p>
            {href && solution.ctaLabel && (
              <Link className="more" href={localizedHref(href, locale)}>
                {solution.ctaLabel}
              </Link>
            )}
          </article>
        );
      })}
    </div>
  );
}
