import clsx from "clsx";
import type { ReactNode } from "react";

type ThemeButtonProps = {
  children: ReactNode;
  /** Renders an `<a>` when set, otherwise a `<span>` (e.g. inside a card that is already a link). */
  href?: string;
  /** Opens the link in a new tab. */
  external?: boolean;
  className?: string;
  /** Button background while hovered, e.g. "hover:bg-[#17722b]" (behind the sweep circle; transparent by default). */
  hoverBgClassName?: string;
  /** Colour of the circle that sweeps up on hover, e.g. "hover:before:bg-[rgba(206,56,91,0.9)]". */
  sweepClassName?: string;
};

const base = clsx(
  "relative z-[1] inline-flex cursor-pointer items-center overflow-hidden rounded-[50px] border-none bg-primary px-[34px] py-4",
  "text-center align-middle font-button text-[14px] leading-[1.2rem] font-medium text-white uppercase select-none",
  "transition-all duration-300 ease-[ease] hover:text-white",
  // Circle that sweeps up from below on hover
  "before:absolute before:top-[110%] before:left-1/2 before:-z-1 before:h-[200%] before:w-[200%] before:-translate-x-1/2",
  "before:rounded-full before:bg-[#586767] before:duration-800 hover:before:top-[-40%]",
);

/** The site's green pill button with an arrow and a sweep-up hover effect. */
export function ThemeButton({
  children,
  href,
  external,
  className,
  hoverBgClassName = "hover:bg-transparent",
  sweepClassName,
}: ThemeButtonProps) {
  const classes = clsx(base, hoverBgClassName, sweepClassName, className);
  const content = (
    <>
      {children}
      <i className="fa-solid fa-arrow-right relative -top-px ml-[10px] text-[14px] subpixel-antialiased!" />
    </>
  );

  if (href) {
    return (
      <a href={href} target={external ? "_blank" : undefined} className={classes}>
        {content}
      </a>
    );
  }

  return <span className={classes}>{content}</span>;
}
