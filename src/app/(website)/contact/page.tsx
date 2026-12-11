import { CmsSections, CmsLink } from "@/components/cms-content";
import { getPublicPage, pageMetadata } from "@/lib/public-page";
import { queryString } from "@/lib/urls";
import { requestType } from "@contracts";
import { ContactForm } from "@/components/forms";

export const generateMetadata = () => pageMetadata("contact");

export default async function ContactPage({
  searchParams,
}: PageProps<"/contact">) {
  const data = await getPublicPage("contact");
  if (!data) return null;
  const { page, products, settings } = data;
  const query = await searchParams;
  const copy = settings.requestForm;
  const formReady = !!(copy?.tabs && copy.labels && copy.messages);
  const requested = requestType.safeParse(queryString(query, "type"));
  const prefill = {
    type: requested.success ? requested.data : ("solution" as const),
    area: queryString(query, "area"),
    product: queryString(query, "product"),
    message: queryString(query, "message"),
    cart: queryString(query, "cart") === "1",
  };
  const productOptions = products.map(({ name, slug }) => ({ name, slug }));

  return (
    <main id="main" data-page="contact">
      <CmsSections
        sections={page.sections}
        views={{
          // Contact details and shortcuts
          "section-1": ({ text, field }) => (
            <section className="py-section pb-0">
              <div className="mx-auto max-w-site px-gutter text-center">
                <h1 className="text-hero">{text("item-1")}</h1>
                <p className="lead mx-auto mt-3">{text("item-2")}</p>
                <p className="meta justify-center flex-wrap [gap:8px_22px] mt-4">
                  <span>
                    <b className="text-cooperion-ink">{text("item-3")}</b>
                    {text("item-4")}
                  </span>
                  <span>
                    <b className="text-cooperion-ink">{text("item-5")}</b>
                    {text("item-6")}
                  </span>
                  <span>
                    <b className="text-cooperion-ink">{text("item-7")}</b>
                    {text("item-8")}
                  </span>
                </p>
                <div className="my-9 grid gap-6 text-left min-[861px]:grid-cols-2">
                  <article className="overflow-hidden rounded-[10px] bg-cooperion-blue text-white">
                    <h3 className="bg-black/14 p-3 text-center text-base font-bold tracking-[.08em] text-inherit uppercase">
                      {text("item-9")}
                    </h3>
                    <div className="flex flex-col items-start gap-3 px-6.5 pt-6 pb-7 text-[15px]">
                      <b className="text-[20px]">{text("item-10")}</b>
                      <p>{text("item-11")}</p>
                      <CmsLink
                        className="btn btn--gold btn--sm"
                        field={field("item-12")}
                      >
                        {text("item-13")}
                      </CmsLink>
                    </div>
                  </article>
                  <article className="overflow-hidden rounded-[10px] bg-cooperion-magenta text-white">
                    <h3 className="bg-black/14 p-3 text-center text-base font-bold tracking-[.08em] text-inherit uppercase">
                      {text("item-14")}
                    </h3>
                    <div className="flex flex-col items-start gap-3 px-6.5 pt-6 pb-7 text-[15px]">
                      <b className="text-[20px]">{text("item-15")}</b>
                      <p>{text("item-16")}</p>
                      <CmsLink
                        className="btn btn--gold btn--sm"
                        field={field("item-17")}
                      >
                        {text("item-18")}
                      </CmsLink>
                    </div>
                  </article>
                </div>
              </div>
            </section>
          ),
          // Partnership options
          partner: ({ text, field }) => (
            <section className="py-section dark" id="partner">
              <svg
                className="arcs h-[min(70%,360px)] max-[1100px]:hidden"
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
                <div className="dark__txt max-w-[min(820px,70%)]">
                  <h2 className="text-section-title">{text("item-1")}</h2>
                  <p className="mt-3">{text("item-2")}</p>
                </div>
                <div className="pcards max-w-[min(880px,calc(100%_-_320px))] max-[1100px]:max-w-none">
                  <div>
                    <svg
                      width="32"
                      height="32"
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
                    <h3 className="text-card-title">{text("item-3")}</h3>
                    <p>{text("item-4")}</p>
                  </div>
                  <div>
                    <svg
                      width="32"
                      height="32"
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
                    <h3 className="text-card-title">{text("item-5")}</h3>
                    <p>{text("item-6")}</p>
                  </div>
                  <div>
                    <svg
                      width="32"
                      height="32"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M14.8 9.2c-.6-.9-1.6-1.4-2.8-1.4-1.7 0-3 .9-3 2.2 0 3 6 1.5 6 4.2 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.6-3-1.5M12 6v1.8M12 16.4v1.6" />
                    </svg>
                    <h3 className="text-card-title">{text("item-7")}</h3>
                    <p>{text("item-8")}</p>
                  </div>
                </div>
                <div className="btns">
                  <CmsLink className="btn btn--gold" field={field("item-9")}>
                    {text("item-10")}
                  </CmsLink>
                </div>
              </div>
            </section>
          ),
          // Request form
          "section-3": ({ text }) => (
            <section className="py-section">
              <div className="mx-auto max-w-prose-column px-gutter">
                <h2 className="text-section-title mb-5">{text("item-1")}</h2>
                {formReady ? (
                  <ContactForm
                    key={JSON.stringify(prefill)}
                    copy={copy}
                    products={productOptions}
                    prefill={prefill}
                  />
                ) : (
                  <p>The request form is temporarily unavailable.</p>
                )}
              </div>
            </section>
          ),
        }}
      />
    </main>
  );
}
