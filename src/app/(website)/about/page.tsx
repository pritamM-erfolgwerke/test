import { CmsSections, CmsFigure, CmsLink } from "@/components/cms-content";
import { getPublicPage, pageMetadata } from "@/lib/public-page";

export const generateMetadata = () => pageMetadata("about");

export default async function AboutPage() {
  const data = await getPublicPage("about");
  if (!data) return null;
  const { page } = data;

  return (
    <main id="main" data-page="about">
      <CmsSections
        sections={page.sections}
        views={{
          // About Cooperion hero
          "section-1": ({ text, field }) => (
            <section className="phead">
              <div className="mx-auto max-w-site px-gutter">
                <div className="hero">
                  <div>
                    <h1 className="text-hero">{text("item-1")}</h1>
                    <p className="lead">{text("item-2")}</p>
                  </div>
                  <CmsFigure
                    className="pic [--c:#001631] [--ar:4/3]"
                    field={field("item-3")}
                    fallback={
                      <>
                        <svg
                          className="arcs"
                          viewBox="0 0 500 500"
                          preserveAspectRatio="xMaxYMax meet"
                          aria-hidden="true"
                        >
                          <circle cx="500" cy="500" r="500.0" fill="#FF7900" />
                          <circle cx="500" cy="500" r="366.7" fill="#FFB900" />
                          <circle cx="500" cy="500" r="233.3" fill="#28B8EB" />
                        </svg>
                        <span className="cap">{text("item-4")}</span>
                      </>
                    }
                  />
                </div>
              </div>
            </section>
          ),
          // How the cooperative works
          "section-2": ({ text }) => (
            <section className="py-section">
              <div
                className="mx-auto max-w-prose-column px-gutter prose"
                id="who"
              >
                <h2>{text("item-1")}</h2>
                <h3>{text("item-2")}</h3>
                <p>{text("item-3")}</p>
                <h3>{text("item-4")}</h3>
                <p>{text("item-5")}</p>
              </div>
            </section>
          ),
          // Quote
          "section-3": ({ text }) => (
            <section className="py-section quote">
              <div className="mx-auto max-w-site px-gutter">
                <blockquote>{text("item-1")}</blockquote>
                <p>{text("item-2")}</p>
              </div>
            </section>
          ),
          // Values
          values: ({ text }) => (
            <section className="py-section" id="values">
              <div className="mx-auto max-w-site px-gutter">
                <h2 className="text-section-title mb-10">{text("item-1")}</h2>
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
                      <path d="M12 3l9 5-9 5-9-5z" />
                      <path d="M3 12l9 5 9-5" />
                      <path d="M3 16l9 5 9-5" />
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
                      <path d="M3 9l9-5 9 5" />
                      <path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8" />
                      <path d="M3 20h18" />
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
                      <circle cx="12" cy="12" r="9" />
                      <path d="M3 12h18" />
                      <path d="M12 3c2.5 2.5 3.8 5.5 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.5-3.8-9S9.5 5.5 12 3z" />
                    </svg>
                    <h3 className="text-card-title">{text("item-6")}</h3>
                    <p>{text("item-7")}</p>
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
                      <path d="M3 8.5 12 4l9 4.5-9 4.5z" />
                      <path d="M7 10.6V15c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.4" />
                    </svg>
                    <h3 className="text-card-title">{text("item-8")}</h3>
                    <p>{text("item-9")}</p>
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
                      <circle cx="8" cy="12" r="5" />
                      <circle cx="16" cy="12" r="5" />
                    </svg>
                    <h3 className="text-card-title">{text("item-10")}</h3>
                    <p>{text("item-11")}</p>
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
                      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                    </svg>
                    <h3 className="text-card-title">{text("item-12")}</h3>
                    <p>{text("item-13")}</p>
                  </div>
                </div>
              </div>
            </section>
          ),
          // Cooperative principles
          "section-5": ({ text, field }) => (
            <section className="py-section bg-cooperion-grey">
              <div className="mx-auto max-w-site px-gutter">
                <div className="row" id="principles">
                  <div>
                    <h2 className="text-section-title">{text("item-1")}</h2>
                    <p className="lead">{text("item-2")}</p>
                    <div className="btns">
                      <CmsLink
                        className="btn btn--ink btn--sm"
                        field={field("item-3")}
                      >
                        {text("item-4")}
                      </CmsLink>
                    </div>
                    <p className="text-note text-cooperion-muted mt-4.5">
                      {text("item-5")}
                    </p>
                  </div>
                  <ol className="list-none bg-white rounded-[10px] py-2 px-6">
                    <li className="flex gap-4 py-3.5 px-0 [border-bottom:1px_solid_var(--color-cooperion-rule)]">
                      <b className="text-cooperion-blue min-w-4.5">
                        {text("item-6")}
                      </b>
                      <span>
                        <span className="block text-cooperion-ink font-semibold">
                          {text("item-7")}
                        </span>
                        <span className="text-small">{text("item-8")}</span>
                      </span>
                    </li>
                    <li className="flex gap-4 py-3.5 px-0 [border-bottom:1px_solid_var(--color-cooperion-rule)]">
                      <b className="text-cooperion-blue min-w-4.5">
                        {text("item-9")}
                      </b>
                      <span>
                        <span className="block text-cooperion-ink font-semibold">
                          {text("item-10")}
                        </span>
                        <span className="text-small">{text("item-11")}</span>
                      </span>
                    </li>
                    <li className="flex gap-4 py-3.5 px-0 [border-bottom:1px_solid_var(--color-cooperion-rule)]">
                      <b className="text-cooperion-blue min-w-4.5">
                        {text("item-12")}
                      </b>
                      <span>
                        <span className="block text-cooperion-ink font-semibold">
                          {text("item-13")}
                        </span>
                        <span className="text-small">{text("item-14")}</span>
                      </span>
                    </li>
                    <li className="flex gap-4 py-3.5 px-0 [border-bottom:1px_solid_var(--color-cooperion-rule)]">
                      <b className="text-cooperion-blue min-w-4.5">
                        {text("item-15")}
                      </b>
                      <span>
                        <span className="block text-cooperion-ink font-semibold">
                          {text("item-16")}
                        </span>
                        <span className="text-small">{text("item-17")}</span>
                      </span>
                    </li>
                    <li className="flex gap-4 py-3.5 px-0 [border-bottom:1px_solid_var(--color-cooperion-rule)]">
                      <b className="text-cooperion-blue min-w-4.5">
                        {text("item-18")}
                      </b>
                      <span>
                        <span className="block text-cooperion-ink font-semibold">
                          {text("item-19")}
                        </span>
                        <span className="text-small">{text("item-20")}</span>
                      </span>
                    </li>
                    <li className="flex gap-4 py-3.5 px-0 [border-bottom:1px_solid_var(--color-cooperion-rule)]">
                      <b className="text-cooperion-blue min-w-4.5">
                        {text("item-21")}
                      </b>
                      <span>
                        <span className="block text-cooperion-ink font-semibold">
                          {text("item-22")}
                        </span>
                        <span className="text-small">{text("item-23")}</span>
                      </span>
                    </li>
                    <li className="flex gap-4 py-3.5 px-0 [border-bottom:1px_solid_var(--color-cooperion-rule)]">
                      <b className="text-cooperion-blue min-w-4.5">
                        {text("item-24")}
                      </b>
                      <span>
                        <span className="block text-cooperion-ink font-semibold">
                          {text("item-25")}
                        </span>
                        <span className="text-small">{text("item-26")}</span>
                      </span>
                    </li>
                  </ol>
                </div>
                <div className="row row--flip" id="governance">
                  <CmsFigure
                    className="pic [--c:#FFB900] [--ar:4/3]"
                    field={field("item-27")}
                    fallback={
                      <>
                        <svg
                          className="arcs"
                          viewBox="0 0 500 500"
                          preserveAspectRatio="xMaxYMax meet"
                          aria-hidden="true"
                        >
                          <circle cx="500" cy="500" r="500.0" fill="#FFC62E" />
                          <circle cx="500" cy="500" r="366.7" fill="#FFD566" />
                          <circle cx="500" cy="500" r="233.3" fill="#FFE49E" />
                        </svg>
                        <span className="cap">{text("item-28")}</span>
                      </>
                    }
                  />
                  <div>
                    <h2 className="text-section-title">{text("item-29")}</h2>
                    <p className="lead">{text("item-30")}</p>
                    <p className="text-note text-cooperion-muted mt-3">
                      {text("item-31")}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          ),
          // People and ownership
          people: ({ text, field }) => (
            <section className="py-section" id="people">
              <div className="mx-auto max-w-site px-gutter">
                <div className="row">
                  <div>
                    <h2 className="text-section-title">{text("item-1")}</h2>
                    <p className="lead">{text("item-2")}</p>
                  </div>
                  <CmsFigure
                    className="pic [--c:#0B2A55] [--ar:10/7]"
                    field={field("item-3")}
                    fallback={
                      <>
                        <svg
                          className="arcs"
                          viewBox="0 0 500 500"
                          preserveAspectRatio="xMaxYMax meet"
                          aria-hidden="true"
                        >
                          <circle cx="500" cy="500" r="500.0" fill="#FF7900" />
                          <circle cx="500" cy="500" r="366.7" fill="#FFB900" />
                          <circle cx="500" cy="500" r="233.3" fill="#28B8EB" />
                        </svg>
                        <span className="cap">{text("item-4")}</span>
                      </>
                    }
                  />
                </div>
                <div className="cards mt-14">
                  <figure className="card m-0 p-6.5 gap-4.5">
                    <blockquote className="m-0 text-[18px] font-medium text-cooperion-ink">
                      {text("item-5")}
                    </blockquote>
                    <figcaption className="meta">
                      <span className="mono [--c:#E9EDF3] [--t:#5A6478]">
                        {text("item-6")}
                      </span>
                      <span>{text("item-7")}</span>
                    </figcaption>
                  </figure>
                  <figure className="card m-0 p-6.5 gap-4.5">
                    <blockquote className="m-0 text-[18px] font-medium text-cooperion-ink">
                      {text("item-8")}
                    </blockquote>
                    <figcaption className="meta">
                      <span className="mono [--c:#E9EDF3] [--t:#5A6478]">
                        {text("item-9")}
                      </span>
                      <span>{text("item-10")}</span>
                    </figcaption>
                  </figure>
                  <figure className="card m-0 p-6.5 gap-4.5">
                    <blockquote className="m-0 text-[18px] font-medium text-cooperion-ink">
                      {text("item-11")}
                    </blockquote>
                    <figcaption className="meta">
                      <span className="mono [--c:#E9EDF3] [--t:#5A6478]">
                        {text("item-12")}
                      </span>
                      <span>{text("item-13")}</span>
                    </figcaption>
                  </figure>
                </div>
                <p className="text-note text-cooperion-muted mt-3.5">
                  {text("item-14")}
                </p>
              </div>
            </section>
          ),
          // Membership invitation
          "section-7": ({ text, field }) => (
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
