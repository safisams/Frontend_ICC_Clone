import clsx from "clsx";
import type { ComponentProps } from "react";

type EmbedFrameProps = ComponentProps<"iframe"> & {
  title: string;
  /** Classes for the wrapping div (e.g. top padding). */
  wrapperClassName?: string;
};

/**
 * Full-width embedded page (portal, form, PDF, map). The frame stays inline like the original's
 * iframes, which keeps the same few pixels of space below it; set its height through `className`.
 */
export function EmbedFrame({ wrapperClassName, className, title, ...props }: EmbedFrameProps) {
  return (
    <div className={wrapperClassName}>
      <iframe title={title} className={clsx("inline w-full border-0 align-baseline", className)} {...props} />
    </div>
  );
}
