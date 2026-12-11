"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
  type SVGProps,
} from "react";

const Highlight = createContext({ active: "", change: (_value: string) => {} });

export function HighlightGroup({ children }: { children: ReactNode }) {
  const [active, change] = useState("");
  return (
    <Highlight.Provider value={{ active, change }}>
      {children}
    </Highlight.Provider>
  );
}

export function LayerButton({
  value,
  children,
  ...props
}: HTMLAttributes<HTMLButtonElement> & { value: string }) {
  const { active, change } = useContext(Highlight);
  return (
    <button
      {...props}
      type="button"
      aria-pressed={active === value}
      onClick={() => change(active === value ? "" : value)}
    >
      {children}
    </button>
  );
}

export function LayerDiagram(props: SVGProps<SVGSVGElement>) {
  const { active } = useContext(Highlight);
  return <svg {...props} data-show={active || undefined} />;
}

export function Network(props: SVGProps<SVGSVGElement>) {
  const { active, change } = useContext(Highlight);
  return (
    <svg
      {...props}
      role="group"
      className={"net" + (active ? " hl" : "")}
      onMouseLeave={() => change("")}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) change("");
      }}
    />
  );
}

export function NetworkNode({
  value,
  ...props
}: SVGProps<SVGGElement> & { value: string }) {
  const { active, change } = useContext(Highlight);
  return (
    <g
      {...props}
      className={"net-m" + (active === value ? " on" : "")}
      aria-pressed={active === value}
      onMouseEnter={() => change(value)}
      onFocus={() => change(value)}
      onClick={() => change(active === value ? "" : value)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          change(value);
        }
        if (event.key === "Escape") change("");
      }}
    />
  );
}

export function NetworkLine({
  value,
  ...props
}: SVGProps<SVGPathElement> & { value: string }) {
  const { active } = useContext(Highlight);
  return (
    <path
      {...props}
      className={(props.className ?? "") + (active === value ? " on" : "")}
    />
  );
}

export function AnimatedFigure(props: HTMLAttributes<HTMLElement>) {
  const element = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (
      !element.current ||
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);
  return (
    <figure
      {...props}
      className={props.className + (visible ? " in observed" : "")}
      ref={element}
    />
  );
}
