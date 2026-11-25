"use client";

import { Collapse, Drawer } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Link from "next/link";
import clsx from "clsx";
import type { NavLink } from "@/data/navigation";
import { contact, socialLinks } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

type MobileMenuProps = { opened: boolean; onClose: () => void; links: NavLink[]; activeHref?: string };

function MobileNavItem({ link, active, onNavigate }: { link: NavLink; active: boolean; onNavigate: () => void }) {
  const [open, { toggle }] = useDisclosure(false);
  const linkClass =
    "relative block px-[25px] py-[10px] text-[15px] leading-[24px] font-medium uppercase transition-all duration-500";

  return (
    <li className="relative block border-t border-black/10">
      <a
        href={link.href}
        target={link.external ? "_blank" : undefined}
        onClick={link.href ? onNavigate : undefined}
        className={clsx(linkClass, active ? "text-primary" : "text-heading")}
      >
        {link.label}
      </a>

      {link.children && (
        <>
          <Collapse expanded={open} transitionDuration={500}>
            <ul>
              {link.children.map((child) => (
                <li key={child.label} className="relative block border-t border-black/10">
                  {child.href ? (
                    <a
                      href={child.href}
                      target={child.external ? "_blank" : undefined}
                      onClick={onNavigate}
                      className={clsx(linkClass, "ml-5 text-heading")}
                    >
                      {child.label}
                    </a>
                  ) : (
                    // Options without an href are shown as plain text (e.g. Customer Care)
                    <span className={clsx(linkClass, "ml-5 text-heading")}>{child.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </Collapse>
          <button
            type="button"
            aria-label={`Toggle ${link.label}`}
            onClick={toggle}
            className={clsx(
              "absolute top-[6px] right-[6px] z-[5] size-8 rounded-[4px] text-center text-[16px] leading-8 transition-all duration-500",
              open ? "rotate-90 bg-primary text-white" : "bg-[#efefef] text-primary",
            )}
          >
            <span className="fas fa-angle-down" />
          </button>
        </>
      )}
    </li>
  );
}

/** Off-canvas menu shown below 1200px (Mantine Drawer). */
export function MobileMenu({ opened, onClose, links, activeHref }: MobileMenuProps) {
  return (
    <Drawer
      opened={opened}
      onClose={onClose}
      position="right"
      size={350}
      keepMounted
      withCloseButton={false}
      transitionProps={{ duration: 700, timingFunction: "ease" }}
      overlayProps={{ color: "#fff", backgroundOpacity: 0.8 }}
      classNames={{
        content: "max-w-full rounded-none! bg-white shadow-[-9px_0_14px_0_rgba(0,0,0,0.06)]",
        body: "p-0",
      }}
    >
      <nav className="relative">
        <button
          type="button"
          aria-label="Close menu"
          onClick={onClose}
          className={clsx(
            "absolute top-7 right-[25px] z-10 inline-flex size-[45px] items-center justify-center rounded-full bg-[#efefef] text-center text-[20px] text-primary transition-all duration-900 ease-[ease]",
            opened && "rotate-[360deg]",
          )}
        >
          <i className="fa-solid fa-xmark" />
        </button>

        <div className="relative px-[25px] py-[30px] text-left">
          <Link href="/" onClick={onClose}>
            <img src="/assets/img/logo.png" alt="ICC Communication" className="w-[150px]" />
          </Link>
        </div>

        <ul className="relative block w-full border-b border-black/10">
          {links.map((link) => (
            <MobileNavItem key={link.label} link={link} active={link.href === activeHref} onNavigate={onClose} />
          ))}
        </ul>

        <div className="relative px-5 py-[30px] text-center">
          <ul className="flex flex-wrap items-center">
            {socialLinks.map(({ label, href, icon }) => (
              <li key={label} className="relative mx-[5px] mb-[10px] inline-block">
                <a
                  href={href}
                  target="_blank"
                  aria-label={label}
                  className="relative block size-10 rounded-full bg-[#efefef] text-[16px] leading-[42px] text-heading transition-all duration-500 hover:bg-primary hover:text-white"
                >
                  <i className={icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <ul className="mb-6 px-4">
          <li className="mb-2">
            <Icon name="flaticon-telephone-handle-silhouette" />{" "}
            <span>
              <a href={`tel:${contact.phone}`} className="text-secondary">
                {contact.phone}
              </a>
            </span>
          </li>
          <li className="mb-2 flex items-center">
            <Icon name="flaticon-email" className="mr-2" />
            <a className="text-secondary" href={`mailto:${contact.supportEmail}`}>
              {contact.supportEmail}
            </a>
          </li>
        </ul>
      </nav>
    </Drawer>
  );
}
