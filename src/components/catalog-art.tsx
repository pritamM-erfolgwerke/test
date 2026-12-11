import Image from "next/image";
import { Compass, LaptopMinimal, UsersRound, Zap } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import type { Media } from "@/lib/content-types";
import { mediaPath } from "@/lib/urls";

const palette = {
  digital: ["var(--color-cooperion-magenta)", "#D02E90", "#DD66AE", "#E99ECC"],
  cooperative: ["var(--color-cooperion-blue)", "#2E74B8", "#669ACB", "#9EBFDE"],
  energy: ["var(--color-cooperion-sky)", "#4FC5EF", "#7ED4F3", "#ADE4F7"],
  advisory: ["var(--color-cooperion-orange)", "#FF912E", "#FFAF66", "#FFCC9E"],
};

export const areaNames: Record<string, string> = {
  digital: "Digital & AI",
  cooperative: "Cooperative solutions",
  energy: "Energy & clean fuels",
  advisory: "Advisory",
};

export function CatalogArt({
  area,
  image,
  label,
  className,
  marker,
}: {
  area?: string | null;
  image?: Media | null;
  label: string;
  className: string;
  marker?: ReactNode;
}) {
  const colors = palette[area as keyof typeof palette] ?? palette.cooperative;
  const text =
    area === "energy" || area === "advisory"
      ? "var(--color-cooperion-ink)"
      : "#fff";
  const Icon =
    area === "energy"
      ? Zap
      : area === "digital"
        ? LaptopMinimal
        : area === "advisory"
          ? Compass
          : UsersRound;
  const href = mediaPath(image);
  return (
    <div
      className={className + " catalog-art"}
      style={
        {
          "--area-color": colors[0],
          "--c": colors[0],
          "--t": text,
        } as CSSProperties
      }
    >
      {href ? (
        <Image
          src={href}
          alt={image?.alternativeText || label}
          fill
          className="slot-img"
          sizes={
            className.includes("logo-box")
              ? "96px"
              : "(max-width: 700px) 100vw, 420px"
          }
        />
      ) : (
        <>
          {!marker && (
            <svg
              viewBox="0 0 300 300"
              preserveAspectRatio="xMaxYMax slice"
              aria-hidden="true"
            >
              {colors.slice(1).map((color, index) => (
                <circle
                  key={color}
                  cx="300"
                  cy="300"
                  r={300 - index * 80}
                  fill={color}
                />
              ))}
            </svg>
          )}
          {marker !== undefined ? (
            <span aria-hidden="true">{marker}</span>
          ) : (
            className.includes("logo-box") && (
              <span aria-hidden="true">
                <Icon size={30} strokeWidth={1.75} />
              </span>
            )
          )}
        </>
      )}
    </div>
  );
}
