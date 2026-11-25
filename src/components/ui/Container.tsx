import clsx from "clsx";
import type { HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  /** Full-width container (Bootstrap's `.container-fluid`). */
  fluid?: boolean;
};

/**
 * Bootstrap-style container with 15px side padding. Max-widths match the original theme,
 * which widens the container to 1320px from 1200px up (it overrides Bootstrap's 1140px).
 */
export function Container({ fluid = false, className, ...props }: ContainerProps) {
  return (
    <div
      className={clsx(
        "mx-auto w-full px-[15px]",
        !fluid && "sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1320px]",
        className,
      )}
      {...props}
    />
  );
}
