import clsx from "clsx";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { heroPoints, heroServices, heroStats } from "@/data/home";
import { whatsappLink } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

type HeroButtonProps = {
  href: string;
  variant: "primary" | "secondary" | "shop";
  external?: boolean;
  children: ReactNode;
};

const buttonVariants = {
  primary:
    "border-primary bg-primary text-white shadow-[0_18px_40px_rgba(27,134,51,0.28)] hover:border-primary-dark hover:bg-primary-dark hover:text-white",
  secondary:
    "border-white/18 bg-white/8 text-white backdrop-blur-[14px] hover:border-white/35 hover:bg-white/14 hover:text-white",
  // White button with a pulsing shadow, a light sweep (before:) and a thin inner border (after:)
  shop: clsx(
    "isolate animate-shop-focus bg-[linear-gradient(135deg,rgba(255,255,255,0.98)_0%,rgba(240,255,245,0.94)_100%)] text-[#12311d] shadow-[0_18px_46px_rgba(3,20,12,0.28),inset_0_0_0_1px_rgba(27,134,51,0.18)]",
    "hover:bg-white hover:bg-none hover:text-[#12311d] hover:shadow-[0_22px_54px_rgba(3,20,12,0.34),inset_0_0_0_1px_rgba(27,134,51,0.28)]",
    "before:absolute before:inset-y-[-2px] before:left-[-48%] before:z-[1] before:w-[42%] before:skew-x-[-18deg] before:animate-shop-flow",
    "before:bg-[linear-gradient(110deg,transparent_0%,rgba(27,134,51,0.16)_35%,rgba(255,255,255,0.78)_52%,rgba(27,134,51,0.18)_68%,transparent_100%)]",
    "after:absolute after:inset-[3px] after:z-[1] after:rounded-[inherit] after:border after:border-[rgba(27,134,51,0.18)]",
    "motion-reduce:animate-none motion-reduce:before:animate-none",
  ),
};

function HeroButton({ href, variant, external, children }: HeroButtonProps) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={clsx(
        "relative inline-flex min-h-[54px] items-center justify-center gap-[0.55rem] overflow-hidden rounded-full border border-transparent px-[1.4rem] py-[0.95rem] font-bold transition-all duration-250 ease-[ease] hover:-translate-y-0.5 hero-mobile:w-full",
        buttonVariants[variant],
      )}
    >
      {children}
    </a>
  );
}

export function Hero() {
  return (
    <div className="relative flex min-h-screen items-center overflow-hidden bg-[#08111f] bg-[url('/assets/img/hero.png')] bg-cover bg-center bg-no-repeat upto-lg:min-h-auto">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(27,134,51,0.22),transparent_30%),linear-gradient(180deg,rgba(4,10,20,0.12)_0%,rgba(4,10,20,0.34)_100%)]" />

      <Container className="relative z-[1] pt-[150px] pb-[70px] hero-mobile:pt-[132px] hero-mobile:pb-12">
        <div className="flex flex-wrap items-center gap-x-[30px] gap-y-12">
          {/* Left: headline, actions and service chips */}
          <div className="w-full lg:w-[calc((100%+30px)*7/12-30px)]">
            <div className="max-w-[760px]">
              <span className="mb-[1.35rem] inline-flex items-center rounded-full border border-white/16 bg-white/8 px-4 py-[0.65rem] text-[0.82rem] font-bold tracking-[0.08em] text-[#e8f5eb] uppercase backdrop-blur-[14px]">
                Trusted Digital Infrastructure
              </span>
              <h1 className="mb-[1.3rem] text-[3rem] leading-[1.02] font-extrabold text-white">
                ICC Communication Limited
              </h1>
              <p className="mb-8 max-w-[680px] text-[clamp(1rem,1.5vw,1.18rem)] leading-[1.75] text-white/82">
                Broadband, telephony, cloud and security solutions delivered with dependable support.
              </p>

              <div className="mb-8 flex flex-wrap gap-4 hero-mobile:flex-col">
                <HeroButton href={whatsappLink()} variant="primary" external>
                  Talk to Sales
                </HeroButton>
                <HeroButton href="https://www.shop.icc.com.bd/" variant="shop" external>
                  <i className="fa-solid fa-cart-shopping relative z-[2] size-7 items-center justify-center rounded-full bg-primary text-[0.82rem] text-white shadow-[0_8px_18px_rgba(27,134,51,0.28)] [--fa-display:inline-flex]" />
                  <span className="relative z-[2]">Explore ICC Shop</span>
                </HeroButton>
                <HeroButton href="/#services" variant="secondary">
                  Explore Services
                </HeroButton>
              </div>

              <ul className="m-0 grid max-w-[720px] grid-cols-2 gap-[0.85rem] hero-mobile:grid-cols-1">
                {heroServices.map(({ icon, label }) => (
                  <li
                    key={label}
                    className="flex items-center gap-[0.8rem] rounded-[18px] border border-white/12 bg-white/6 px-4 py-[0.9rem] text-white backdrop-blur-[14px]"
                  >
                    <Icon name={icon} className="w-[18px] text-center text-[1.05rem] text-[#a7e3b5]" />
                    <span className="text-[0.96rem] font-semibold">{label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: "Why ICC" glass panel */}
          <div className="w-full lg:w-[calc((100%+30px)*5/12-30px)]">
            <aside
              className="rounded-[28px] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0.07)_100%)] p-8 shadow-[0_24px_60px_rgba(0,0,0,0.24)] backdrop-blur-[18px] hero-mobile:rounded-[22px] hero-mobile:p-6"
            >
              <span className="mb-[0.9rem] inline-block text-[0.82rem] font-bold tracking-[0.08em] text-[#b2efbf] uppercase">
                Why ICC Communication
              </span>
              <h2 className="mb-[1.2rem] text-[clamp(1.45rem,2vw,2rem)] leading-[1.25] font-bold text-white">
                Built for performance, security and scale
              </h2>

              <ul className="mb-[1.6rem]">
                {heroPoints.map((point) => (
                  <li
                    key={point}
                    className="relative pl-[1.45rem] leading-[1.65] text-white/82 not-first:mt-[0.85rem] before:absolute before:top-[0.68rem] before:left-0 before:size-2 before:rounded-full before:bg-primary before:shadow-[0_0_0_5px_rgba(27,134,51,0.16)]"
                  >
                    {point}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 gap-4 hero-mobile:grid-cols-1">
                {heroStats.map(({ value, label }) => (
                  <div
                    key={label}
                    className="rounded-[20px] border border-white/8 bg-[rgba(7,18,31,0.38)] px-4 pt-4 pb-[0.95rem]"
                  >
                    <strong className="mb-1 block text-[1.25rem] font-extrabold text-white">{value}</strong>
                    <span className="text-[0.92rem] text-white/68">{label}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </Container>
    </div>
  );
}
