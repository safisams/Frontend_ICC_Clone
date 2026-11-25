import clsx from "clsx";

// Glyph code points in the original site's flaticon font (loaded as `font-flaticon` in the layout).
const FLATICON_GLYPHS: Record<string, string> = {
  email: "",
  "telephone-handle-silhouette": "",
  "internet-banking": "",
  "wifi-router": "",
  sync: "",
  "satellite-dish": "",
  "wifi-router-1": "",
  device: "",
  "play-button": "",
  businessman: "",
  "repair-kit": "",
  megaphone: "",
  "smartphone-call": "",
  pin: "",
};

type IconProps = {
  /** A flaticon name ("flaticon-email") or Font Awesome classes ("fa-solid fa-wifi"). */
  name: string;
  className?: string;
};

/** Renders a flaticon glyph or a Font Awesome icon from the same kind of name string. */
export function Icon({ name, className }: IconProps) {
  if (!name.startsWith("flaticon-")) {
    return <i className={clsx(name, className)} aria-hidden="true" />;
  }

  // Same box as the original's flaticon icons: inline-block with line-height 0 (unless the caller sets one),
  // the glyph itself at line-height 1.
  return (
    <i className={clsx("inline-block", !className?.includes("leading-") && "leading-0", className)} aria-hidden="true">
      <span className="font-flaticon leading-none font-normal! not-italic normal-case antialiased">
        {FLATICON_GLYPHS[name.slice("flaticon-".length)]}
      </span>
    </i>
  );
}
