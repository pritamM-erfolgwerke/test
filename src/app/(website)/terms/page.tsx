import { CmsSections, CmsLink } from "@/components/cms-content";
import { getPublicPage, pageMetadata } from "@/lib/public-page";

export const generateMetadata = () => pageMetadata("terms");

export default async function TermsPage() {
  const data = await getPublicPage("terms");
  if (!data) return null;
  const { page } = data;

  return (
    <main id="main" data-page="terms" className="min-h-screen">
      <CmsSections
        sections={page.sections}
        views={{
          // Terms of use
          "section-1": ({ text, field }) => (
            <section className="py-section">
              <div className="mx-auto max-w-prose-column px-gutter prose">
                <h1 className="text-hero">{text("item-1")}</h1>
                <p className="lead mt-3.5">{text("item-2")}</p>
                <p className="text-cooperion-muted mt-3">{text("item-3")}</p>
                <p className="mt-5">
                  <CmsLink className="more" field={field("item-4")}>
                    {text("item-5")}
                  </CmsLink>
                </p>
              </div>
            </section>
          ),
        }}
      />
    </main>
  );
}
