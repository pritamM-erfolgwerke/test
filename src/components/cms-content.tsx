import Image from "next/image";
import Link from "next/link";
import { Fragment, type ComponentPropsWithoutRef, type ReactNode } from "react";
import type { ContentField, Section } from "@/lib/content-types";
import { mediaPath, safeLink } from "@/lib/urls";
import { localizedHref } from "@/lib/locale";
import { requestLocale } from "@/lib/request-locale";

export function sectionFields(section: Section) {
  const fields = new Map(section.fields?.map((field) => [field.key, field]));
  return {
    text: (key: string) => fields.get(key)?.copyText ?? "",
    field: (key: string) => fields.get(key),
  };
}

type SectionView = (fields: ReturnType<typeof sectionFields>) => ReactNode;

/** Keep the ordering and visibility chosen in Strapi. Layouts live in the route files. */
export function CmsSections({
  sections,
  views,
}: {
  sections: Section[];
  views: Record<string, SectionView>;
}) {
  return sections.map((section) => {
    if (!section.visible || !Object.hasOwn(views, section.key)) return null;
    return (
      <Fragment key={section.key}>
        {views[section.key](sectionFields(section))}
      </Fragment>
    );
  });
}

export async function CmsLink({
  field,
  ...props
}: Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & {
  field?: ContentField;
}) {
  const href = safeLink(field?.destination);
  return href ? (
    <Link
      {...props}
      href={localizedHref(href, await requestLocale())}
      aria-label={field?.altText || undefined}
    />
  ) : null;
}

export function CmsImage({
  field,
  className,
  width,
  height,
}: {
  field?: ContentField;
  className?: string;
  width?: number;
  height?: number;
}) {
  const src = mediaPath(field?.media);
  return src ? (
    <Image
      src={src}
      className={className}
      alt={field?.altText || field?.media?.alternativeText || ""}
      width={width || field?.media?.width || 230}
      height={height || field?.media?.height || 57}
    />
  ) : null;
}

export function CmsFigure({
  field,
  fallback,
  children,
  ...props
}: ComponentPropsWithoutRef<"figure"> & {
  field?: ContentField;
  fallback: ReactNode;
}) {
  const src = mediaPath(field?.media);
  return (
    <figure {...props}>
      {src ? (
        <Image
          src={src}
          alt={field?.altText || field?.media?.alternativeText || ""}
          fill
          sizes="(max-width: 860px) 100vw, 560px"
          className="object-cover"
        />
      ) : (
        fallback
      )}
      {children}
    </figure>
  );
}
