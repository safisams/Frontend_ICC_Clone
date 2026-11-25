import clsx from "clsx";
import type { Plan } from "@/data/plans";
import { whatsappLink } from "@/data/site";
import { ThemeButton } from "./ThemeButton";

type PlanCardProps = Plan & {
  /** "large" for SME plans, "medium" for IP-PABX plans. */
  titleSize: "large" | "medium";
  /** Button background on hover, e.g. "hover:bg-[#17722b]" (the original's Bootstrap btn-secondary / btn-primary hover colours). */
  ctaHoverClassName: string;
  /** Stretch to the row height. */
  fill?: boolean;
};

/** Bootstrap-style price card: green title bar, price, feature rows and a WhatsApp button. */
export function PlanCard({ name, price, spacedUnit, features, cta, titleSize, ctaHoverClassName, fill }: PlanCardProps) {
  return (
    <div
      className={clsx(
        "flex flex-col rounded-[6px] border border-black/[0.176] bg-white text-dark-text shadow-[0_0.125rem_0.25rem_rgba(0,0,0,0.075)]",
        fill && "h-full",
      )}
    >
      <div
        className={clsx(
          "border-b border-black/[0.176] bg-primary p-4 text-center text-white",
          titleSize === "large" ? "text-[calc(1.3rem+0.6vw)] xl:text-[1.75rem]" : "text-[1.25rem]",
        )}
      >
        {name}
      </div>

      <div className="flex-auto px-4 pt-4">
        {price && (
          <p className="my-4 text-center text-[calc(1.325rem+0.9vw)] font-semibold xl:text-[2rem]">
            <sup className="text-[calc(1.275rem+0.3vw)] xl:text-[1.5rem]">৳</sup>
            {price}
            {spacedUnit && " "}
            <sub className="text-[1.25rem] font-normal text-body italic">/ month</sub>
          </p>
        )}
        <ul className="flex flex-col text-center">
          {features.map((feature, i) => (
            <li key={i} className="border-b border-[#dee2e6] bg-white px-4 py-2 last:border-b-0">
              {feature}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-b-[5px] border-t border-black/[0.176] bg-[rgba(33,37,41,0.03)] p-4 text-center">
        <ThemeButton href={whatsappLink()} external hoverBgClassName={ctaHoverClassName}>
          {cta}
        </ThemeButton>
      </div>
    </div>
  );
}
