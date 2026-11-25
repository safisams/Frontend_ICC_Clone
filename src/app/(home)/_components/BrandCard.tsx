import clsx from "clsx";
import type { Brand } from "@/data/home";
import { ThemeButton } from "@/components/ui/ThemeButton";
import { Icon } from "@/components/ui/Icon";

/** Square brand tile: shows the logo, reveals a tinted, blurred overlay on hover. */
export function BrandCard({ name, href, logo, icon, description, overlayClassName, buttonSweepClassName }: Brand) {
  return (
    <a
      href={href}
      target="_blank"
      className="group relative block aspect-square w-full overflow-hidden bg-white shadow-[0_12px_32px_rgba(0,0,0,0.08)] transition-transform duration-400 ease-[ease]"
    >
      <div className="flex size-full items-center justify-center">
        <img src={logo} alt={name} className="max-h-[120px] max-w-[340px] object-contain brand-compact:max-w-[260px]" />
      </div>

      <div
        className={clsx(
          "absolute inset-5 flex scale-[0.65] items-center justify-center border border-white/12 text-center opacity-0 backdrop-blur-[10px] transition-[opacity,scale] duration-450 ease-[ease] group-hover:scale-100 group-hover:opacity-100 brand-compact:inset-4",
          overlayClassName,
        )}
      >
        <div className="p-5 text-white">
          <Icon name={icon} className="mb-4 inline-block text-[2rem]! leading-none text-white" />
          <h3 className="mb-[10px] text-[1.25rem] text-white">{name}</h3>
          <p className="mb-4 text-[0.95rem] leading-[1.6] opacity-90">{description}</p>
          <ThemeButton sweepClassName={buttonSweepClassName}>Visit Website</ThemeButton>
        </div>
      </div>
    </a>
  );
}
