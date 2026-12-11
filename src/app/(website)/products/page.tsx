import { CmsSections, CmsFigure } from "@/components/cms-content";
import { getPublicPage, pageMetadata } from "@/lib/public-page";
import {
  DirectorySearchProvider,
  DirectorySearch,
  ProductDirectory,
} from "@/components/catalog";
import { queryString } from "@/lib/urls";

export const generateMetadata = () => pageMetadata("products");

export default async function ProductsPage({
  searchParams,
}: PageProps<"/products">) {
  const data = await getPublicPage("products");
  if (!data) return null;
  const { page, products } = data;
  const member = queryString(await searchParams, "member");

  return (
    <DirectorySearchProvider>
      <main id="main" data-page="products">
        <CmsSections
          sections={page.sections}
          views={{
            // Product directory heading and search
            "section-1": ({ text, field }) => (
              <div className="mx-auto max-w-site px-gutter">
                <section className="dirhead">
                  <div>
                    <h1 className="text-hero text-[clamp(28px,3.2vw,38px)]">
                      {text("item-1")}
                    </h1>
                    <p className="lead mt-3">{text("item-2")}</p>
                    <DirectorySearch area="products" />
                  </div>
                  <CmsFigure
                    className="pic [--c:#C60078] [--ar:16/10]"
                    field={field("item-3")}
                    fallback={
                      <>
                        <svg
                          className="arcs"
                          viewBox="0 0 500 500"
                          preserveAspectRatio="xMaxYMax meet"
                          aria-hidden="true"
                        >
                          <circle cx="500" cy="500" r="500.0" fill="#D02E90" />
                          <circle cx="500" cy="500" r="366.7" fill="#DD66AE" />
                          <circle cx="500" cy="500" r="233.3" fill="#E99ECC" />
                        </svg>
                        <span className="cap">{text("item-4")}</span>
                      </>
                    }
                  />
                </section>
              </div>
            ),
            // Products and filters
            "section-3": () => (
              <div className="mx-auto max-w-site px-gutter">
                <ProductDirectory
                  key={member}
                  products={products}
                  initialMember={member}
                />
              </div>
            ),
            // Catalog note
            "section-5": ({ text }) => (
              <div className="mx-auto max-w-site px-gutter">
                <p className="text-note text-cooperion-muted [margin:20px_0_72px]">
                  {text("item-1")}
                </p>
              </div>
            ),
          }}
        />
      </main>
    </DirectorySearchProvider>
  );
}
