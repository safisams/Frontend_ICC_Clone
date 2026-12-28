import { AppShell, AppShellMain } from "@mantine/core";
import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header, type HeaderProps } from "./Header";
import { WhatsAppFloat } from "./WhatsAppFloat";

type SiteShellProps = {
  /** "page" (default): header above the content. "overlay": header floating over the home hero. */
  headerVariant?: HeaderProps["variant"];
  /** href of the menu item to highlight (none when omitted). */
  activeHref?: string;
  children: ReactNode;
};

/**
 * Frame shared by every page: Mantine's AppShell with the site header, main content and footer.
 *
 * AppShell normally pins the header and footer to the screen. This site's header and footer scroll with the page
 * (the header sticks later, see Header), so each section sets its own position and no heights are configured here.
 */
export function SiteShell({ headerVariant = "page", activeHref, children }: SiteShellProps) {
  return (
    <AppShell withBorder={false} className="relative">
      <Header variant={headerVariant} activeHref={activeHref} />
      <AppShellMain className="min-h-0">{children}</AppShellMain>
      <Footer />
      <WhatsAppFloat />
    </AppShell>
  );
}
