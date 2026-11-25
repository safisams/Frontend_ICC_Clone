import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { contact } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

function TopBarItem({ icon, href, children }: { icon: string; href: string; children: ReactNode }) {
  return (
    <li className="relative my-[3px] mr-5 flex items-center pr-5 text-[14px] font-medium after:absolute after:top-1/2 after:-right-[0.5px] after:h-[15px] after:w-px after:-translate-y-1/2 after:bg-border last:mr-0 last:pr-0 last:after:hidden">
      <Icon name={icon} className="mr-[10px] text-[16px] text-primary" />
      <a href={href} className="text-body hover:text-primary">
        {children}
      </a>
    </li>
  );
}

/** Contact strip above the menu on inner pages, shown from 992px up. */
export function TopBar() {
  return (
    <div className="hidden border-b border-border py-[11px] lg:flex">
      <Container>
        <div className="flex items-center justify-between">
          <ul className="flex flex-wrap items-center">
            <TopBarItem icon="flaticon-telephone-handle-silhouette" href={`tel:${contact.phone}`}>
              {contact.phone}
            </TopBarItem>
            <TopBarItem icon="flaticon-email" href={`mailto:${contact.supportEmail}`}>
              {contact.supportEmail}
            </TopBarItem>
          </ul>
          <ul className="flex items-center justify-end">
            <TopBarItem icon="flaticon-businessman" href="/btrc-approved-tariff">
              BTRC Approved Tariff
            </TopBarItem>
          </ul>
        </div>
      </Container>
    </div>
  );
}
