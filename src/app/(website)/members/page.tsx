import { CmsSections, CmsFigure, CmsLink } from "@/components/cms-content";
import { getPublicPage, pageMetadata } from "@/lib/public-page";
import {
  DirectorySearchProvider,
  DirectorySearch,
  MemberDirectory,
} from "@/components/catalog";
import { queryString } from "@/lib/urls";

export const generateMetadata = () => pageMetadata("members");

export default async function MembersPage({
  searchParams,
}: PageProps<"/members">) {
  const data = await getPublicPage("members");
  if (!data) return null;
  const { page, products, members } = data;
  const region = queryString(await searchParams, "region");

  return (
    <DirectorySearchProvider>
      <main id="main" data-page="members">
        <CmsSections
          sections={page.sections}
          views={{
            // Member directory heading and search
            "section-1": ({ text, field }) => (
              <div className="mx-auto max-w-site px-gutter">
                <section className="dirhead">
                  <div>
                    <h1 className="text-hero text-[clamp(28px,3.2vw,38px)]">
                      {text("item-1")}
                    </h1>
                    <p className="lead mt-3">{text("item-2")}</p>
                    <DirectorySearch area="members" />
                  </div>
                  <CmsFigure
                    className="pic [--c:#FF7900] [--ar:16/10]"
                    field={field("item-3")}
                    fallback={
                      <>
                        <svg
                          className="arcs"
                          viewBox="0 0 500 500"
                          preserveAspectRatio="xMaxYMax meet"
                          aria-hidden="true"
                        >
                          <circle cx="500" cy="500" r="500.0" fill="#FF912E" />
                          <circle cx="500" cy="500" r="366.7" fill="#FFAF66" />
                          <circle cx="500" cy="500" r="233.3" fill="#FFCC9E" />
                        </svg>
                        <span className="cap">{text("item-4")}</span>
                      </>
                    }
                  />
                </section>
              </div>
            ),
            // Members and filters
            "section-3": () => (
              <div className="mx-auto max-w-site px-gutter">
                <MemberDirectory
                  key={region}
                  members={members}
                  products={products}
                  initialRegion={region}
                />
              </div>
            ),
            // Directory note
            "section-5": ({ text }) => (
              <div className="mx-auto max-w-site px-gutter">
                <p className="text-note text-cooperion-muted [margin:20px_0_72px]">
                  {text("item-1")}
                </p>
              </div>
            ),
            // Become a member
            join: ({ text, field }) => (
              <section className="py-section bg-cooperion-grey" id="join">
                <div className="mx-auto max-w-site px-gutter">
                  <div className="row">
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
                      <p className="text-note text-cooperion-muted mt-3.5">
                        {text("item-5")}
                      </p>
                    </div>
                    <CmsFigure
                      className="pic [--c:#0056A8] [--ar:4/3]"
                      field={field("item-6")}
                      fallback={
                        <>
                          <svg
                            className="arcs"
                            viewBox="0 0 500 500"
                            preserveAspectRatio="xMaxYMax meet"
                            aria-hidden="true"
                          >
                            <circle
                              cx="500"
                              cy="500"
                              r="500.0"
                              fill="#2E74B8"
                            />
                            <circle
                              cx="500"
                              cy="500"
                              r="366.7"
                              fill="#669ACB"
                            />
                            <circle
                              cx="500"
                              cy="500"
                              r="233.3"
                              fill="#9EBFDE"
                            />
                          </svg>
                          <span className="cap">{text("item-7")}</span>
                        </>
                      }
                    />
                  </div>
                  <div className="igrid mt-16">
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
                        <circle cx="9" cy="8" r="3" />
                        <path d="M3.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5" />
                        <circle cx="16.5" cy="9" r="2.5" />
                        <path d="M15.6 13.6c.3-.1.6-.1.9-.1 2.5 0 4.5 2 4.5 4.5" />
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
                        <path d="M5 12.5l4.5 4.5L19 7.5" />
                      </svg>
                      <h3 className="text-card-title">{text("item-12")}</h3>
                      <p>{text("item-13")}</p>
                    </div>
                  </div>
                </div>
              </section>
            ),
          }}
        />
      </main>
    </DirectorySearchProvider>
  );
}
