"use client";

import { useDisclosure, useWindowScroll } from "@mantine/hooks";
import Link from "next/link";
import clsx from "clsx";
import { Container } from "@/components/ui/Container";
import { mainNav } from "@/data/navigation";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";
import { TopBar } from "./TopBar";

/** Scroll distance (px) after which the header sticks to the top, same as the original site. */
const STICKY_OFFSET = 245;

type HeaderProps = {
  /** "overlay": white pill floating over the home hero. "page": top bar + plain menu on inner pages. */
  variant?: "overlay" | "page";
  /** href of the menu item to highlight (none when omitted). */
  activeHref?: string;
};

export function Header({ variant = "overlay", activeHref }: HeaderProps) {
  const [scroll] = useWindowScroll();
  const [menuOpened, menu] = useDisclosure(false);
  const isSticky = scroll.y >= STICKY_OFFSET;
  const overlay = variant === "overlay";

  return (
    <header className={clsx(overlay && "absolute z-[3] w-full")}>
      {!overlay && <TopBar />}
      {/* Fills the gap the menu leaves when it becomes fixed (original's #header-top-fixed) */}
      {isSticky && <div className="h-[95px]" />}

      <div
        className={clsx(
          "px-2",
          overlay ? "py-4" : "max-md:py-[15px]",
          isSticky && "fixed inset-x-0 top-0 z-[99] m-auto md:py-4",
        )}
      >
        <Container
          className={clsx(
            isSticky && "animate-fade-in-down rounded-[50px] bg-white shadow-[0_10px_15px_rgba(25,25,25,0.1)]",
          )}
        >
          <div className={clsx("-mx-[15px] px-[15px]", overlay && "rounded-[50px] bg-white")}>
            <button
              type="button"
              aria-label="Open menu"
              onClick={menu.open}
              className="float-right mt-4 w-[38px] rounded-lg border border-heading px-[10px] py-[6px] text-center text-[20px] leading-none text-heading xl:hidden"
            >
              <i className="fas fa-bars" />
            </button>

            <nav className="flex flex-wrap items-center justify-start max-lg:justify-between">
              <div>
                <Link href="/">
                  <img src="/assets/img/logo.png" alt="ICC Communication" className="max-w-[100px]" />
                </Link>
              </div>
              <DesktopNav links={mainNav} activeHref={activeHref} />
            </nav>
          </div>
        </Container>
      </div>

      <MobileMenu opened={menuOpened} onClose={menu.close} links={mainNav} activeHref={activeHref} />
    </header>
  );
}
