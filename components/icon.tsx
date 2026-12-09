export type IconName =
  | "arrow-left"
  | "arrow-up-right"
  | "arrow-down"
  | "command"
  | "target"
  | "sparkle"
  | "bolt"
  | "hash"
  | "plus"
  | "list"
  | "type"
  | "code"
  | "lightbulb"
  | "check"
  | "chevron-up"
  | "lock"
  | "trophy";

/**
 * Renders an SVG file from /public/icons. The SVG is used as a CSS mask,
 * so the icon takes the current text color (and hover colors) like text does.
 */
export function Icon({ name, className = "h-4 w-4" }: { name: IconName; className?: string }) {
  const url = `url(/icons/${name}.svg)`;
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ maskImage: url, WebkitMaskImage: url, maskSize: "contain", WebkitMaskSize: "contain", maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat", maskPosition: "center", WebkitMaskPosition: "center" }}
    />
  );
}
