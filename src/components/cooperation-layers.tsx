import { LayerDiagram } from "./art-interactions";
import type { WebsiteLocale } from "@/lib/locale";

const rings = [
  { radius: 290, part: 'ly--shell', color: 'fill-cooperion-ink', delay: 'motion-safe:[animation-delay:0ms]' },
  { radius: 248, part: 'ly--svc', color: 'fill-cooperion-magenta', delay: 'motion-safe:[animation-delay:65ms]' },
  { radius: 214, part: 'ly--svc', color: 'fill-cooperion-orange', delay: 'motion-safe:[animation-delay:130ms]' },
  { radius: 180, part: 'ly--svc', color: 'fill-cooperion-gold', delay: 'motion-safe:[animation-delay:195ms]' },
  { radius: 146, part: 'ly--svc', color: 'fill-cooperion-sky', delay: 'motion-safe:[animation-delay:260ms]' },
  { radius: 112, part: 'ly--svc', color: 'fill-cooperion-blue', delay: 'motion-safe:[animation-delay:325ms]' },
  { radius: 70, part: 'ly--core', color: 'fill-[#FFE08A]', delay: 'motion-safe:[animation-delay:390ms]' },
];

const points = [[300, 31], [490.2, 109.8], [569, 300], [490.2, 490.2], [300, 569], [109.8, 490.2], [31, 300], [109.8, 109.8]];

export function CooperationLayers({
  labels,
  locale,
  animate = false,
  className,
}: {
  labels: string[];
  locale: WebsiteLocale;
  animate?: boolean;
  className?: string;
}) {
  const Diagram = animate ? "svg" : LayerDiagram;
  return (
    <Diagram
      viewBox="0 0 600 600"
      role="img"
      aria-label={
        locale === "de"
          ? "Mitglieder bilden die äußere Schicht, Lösungen liegen innen und der gemeinsame Nutzen steht im Mittelpunkt"
          : "Members form the outer shell, solution layers sit inside, and shared value sits at the core"
      }
      className={`layers ${className ?? ""}`}
      data-hero-rings={animate || undefined}
    >
      {rings.map(({ radius, part, color, delay }) => (
        <circle
          key={radius}
          cx="300"
          cy="300"
          r={radius}
          data-ring
          className={`ly ${part} ${color} ${animate ? `origin-center [transform-box:fill-box] motion-safe:animate-hero-ring ${delay}` : ""}`}
        />
      ))}
      <g className={animate ? "motion-safe:animate-hero-markers" : undefined}>
        {points.map(([x, y], index) => (
          <g key={index} className="ly ly--shell">
            <circle cx={x} cy={y} r={15} className="fill-white" />
            <text
              x={x}
              y={y + 5}
              textAnchor="middle"
              className="fill-cooperion-ink font-sans text-sm font-bold"
            >
              {labels[index]}
            </text>
          </g>
        ))}
      </g>
    </Diagram>
  );
}
