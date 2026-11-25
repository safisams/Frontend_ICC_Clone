import clsx from "clsx";
import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string };

/** `.section-title` — the main heading style shared by several sections. */
export function SectionTitle({ children, className }: Props) {
  return (
    <h2 className={clsx("text-[clamp(2rem,2.8vw,2.4rem)] font-semibold text-heading", className)}>{children}</h2>
  );
}

/** `.section-intro` — centred intro paragraph under a section title. */
export function SectionIntro({ children, className }: Props) {
  return <p className={clsx("mx-auto mb-0 max-w-[720px] text-body", className)}>{children}</p>;
}
