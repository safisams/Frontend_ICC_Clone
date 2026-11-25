import clsx from "clsx";
import { packageFeatures, type HomePackage } from "@/data/home";
import { whatsappLink } from "@/data/site";

export function PackageCard({ name, speed, price, featured }: HomePackage) {
  return (
    <article
      className={clsx(
        "relative flex h-full flex-col rounded-[20px] border bg-white p-6 max-md:p-5",
        "transition-[translate,box-shadow,border-color] duration-250 ease-[ease]",
        "hover:-translate-y-1 hover:border-[rgba(27,134,51,0.18)] hover:shadow-[0_18px_40px_rgba(15,23,42,0.09)]",
        featured
          ? "border-[rgba(27,134,51,0.24)] shadow-[0_20px_40px_rgba(27,134,51,0.1)]"
          : "border-[rgba(12,16,32,0.08)] shadow-[0_10px_30px_rgba(15,23,42,0.05)]",
      )}
    >
      {featured && (
        <span className="absolute top-4 right-4 rounded-full bg-[rgba(27,134,51,0.1)] px-[0.65rem] py-[0.35rem] text-[0.72rem] font-bold tracking-[0.04em] text-primary uppercase">
          Recommended
        </span>
      )}

      <div className="mb-5 flex flex-col gap-[0.45rem] border-b border-[rgba(12,16,32,0.08)] pb-4">
        <span className="text-[1.35rem] leading-[1.2] font-semibold text-heading">{name}</span>
        <span className="text-[0.95rem] font-medium text-body">{speed}</span>
      </div>

      <div className="mb-5 text-[2rem] leading-none font-bold text-heading">
        ৳{price} <span className="text-[0.92rem] font-medium text-body">/month</span>
      </div>

      <ul className="mb-6 grid gap-[0.8rem]">
        {packageFeatures.map((feature) => (
          <li key={feature} className="flex items-start gap-[0.7rem] text-[0.95rem] leading-[1.6] text-body">
            <i className="fa-solid fa-circle-check mt-1 text-[0.95rem] text-primary" /> {feature}
          </li>
        ))}
      </ul>

      <a
        href={whatsappLink(`Hello I am interested in the ${name} ${speed} package`)}
        target="_blank"
        className="mt-auto inline-flex min-h-[50px] items-center justify-center rounded-[14px] border border-[rgba(12,16,32,0.12)] bg-white text-[0.95rem] font-semibold text-heading transition-all duration-250 ease-[ease] hover:border-primary hover:bg-primary hover:text-white"
      >
        Choose Package
      </a>
    </article>
  );
}
