import { AppShellFooter } from "@mantine/core";
import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { footerLinksPrimary, footerLinksSecondary, type NavLink } from "@/data/navigation";
import { contact, socialLinks } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

// Vertical padding per breakpoint matches the original footer.
const widgetBase = "relative min-h-full py-[30px] sm:py-[50px] md:px-[50px] md:py-[60px] lg:px-0 xl:py-[85px] 2xl:py-[50px]";
// From 1400px up the original's 24% columns with left indents are kept as-is.
const widgetPadding = {
  // Keeps the original left inset of the first column below 1400px
  first: "lg:pl-[25px] xl:pl-[55px] 2xl:pl-0",
  indentLarge: "2xl:pl-20",
  indentSmall: "2xl:pl-10",
};

/**
 * Between 992px and 1399px the original's 24% columns are too narrow for the contact details,
 * so there the contact column gets a fixed width that fits them and the others share the rest, 30px apart.
 */
function FooterWidget({
  padding,
  fitContent,
  children,
}: {
  padding?: keyof typeof widgetPadding;
  fitContent?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={clsx(
        "w-full sm:w-1/2 2xl:w-[24%]",
        // 336px = the certification row (3 × 88px tiles + gaps + its 48px right padding)
        fitContent ? "lg:w-[336px] lg:shrink-0" : "lg:w-auto lg:min-w-0 lg:flex-1 2xl:flex-none",
      )}
    >
      <div className={clsx(widgetBase, padding && widgetPadding[padding])}>{children}</div>
    </div>
  );
}

function FooterLinks({ links }: { links: (NavLink & { bold?: boolean })[] }) {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.label} className={clsx("mt-3", link.bold && "font-semibold")}>
          <a
            href={link.href}
            target={link.external ? "_blank" : undefined}
            className="text-body hover:pl-[5px] hover:text-primary"
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

function ContactLink({ href, icon, text, spaced }: { href: string; icon: string; text: string; spaced?: boolean }) {
  return (
    <a className="inline-flex items-center text-secondary" href={href}>
      <Icon name={icon} className="mr-2 text-[1rem] text-primary" />
      {/* The original applies a 10px bottom margin to one of these spans only */}
      <span className={clsx("block leading-none", spaced ? "mb-[10px]" : "mb-0")}>{text}</span>
    </a>
  );
}

const certifications = [
  { src: "/assets/img/iso.png", alt: "ISO 9001:2015 certified" },
  { src: "/assets/img/iso-27001.webp", alt: "ISO/IEC 27001 information security management certification" },
  { src: "/assets/img/ispab.png", alt: "ISPAB member", href: "https://ispab.org/member-details/Mzk=" },
];

// White rounded tile around each certification logo (72px on phones, 88px from 576px up)
const certTile =
  "flex size-[72px] flex-[0_0_72px] items-center justify-center rounded-[12px] border border-[rgba(15,23,42,0.08)] bg-[rgba(255,255,255,0.78)] p-[0.45rem] object-contain shadow-[0_8px_20px_rgba(15,23,42,0.06)] sm:size-[88px] sm:flex-[0_0_88px] sm:rounded-[14px] sm:p-[0.6rem]";

function Certifications() {
  return (
    <div
      className="flex w-full flex-nowrap items-center justify-center gap-2 sm:gap-3"
      aria-label="Certifications and memberships"
    >
      {certifications.map(({ src, alt, href }) =>
        href ? (
          <a key={src} href={href} target="_blank" rel="noopener noreferrer" className={certTile}>
            <img src={src} alt={alt} loading="lazy" decoding="async" className="block size-full object-contain" />
          </a>
        ) : (
          <img key={src} src={src} alt={alt} loading="lazy" decoding="async" className={certTile} />
        ),
      )}
    </div>
  );
}

async function CopyrightYear() {
  "use cache";
  return new Date().getUTCFullYear();
}

/** Site footer. Must be rendered inside AppShell (see SiteShell). */
export function Footer() {
  return (
    <AppShellFooter className="static">
      <div className="border-t border-border bg-surface">
        <Container>
          <div className="flex flex-wrap lg:flex-nowrap lg:gap-x-[30px] 2xl:gap-x-0">
            {/* About + address */}
            <FooterWidget padding="first">
              <div className="mb-6">
                <Link href="/">
                  <img src="/assets/img/logo.png" alt="ICC Communication" className="max-w-[177px]" />
                </Link>
              </div>
              <p>
                ICC Communication is a nationwide ISP, providing high-speed internet, corporate solutions, VPN, and IP
                Telephony with 24/7 support across Bangladesh.
              </p>
              <h6 className="mt-2">Address</h6>
              <p>{contact.address}</p>
              <p>
                <span className="font-semibold">E-TIN:</span> {contact.etin}
              </p>
              <div className="mt-[22px] flex flex-wrap items-center">
                {socialLinks.map(({ label, href, icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    aria-label={label}
                    className="mr-[10px] block size-[30px] flex-[0_0_30px] rounded-full bg-[#eff2f8] text-center text-[13px] leading-[31px] text-[#a5adbb] last:mr-0 hover:bg-primary hover:text-white"
                  >
                    <i className={icon} />
                  </a>
                ))}
              </div>
            </FooterWidget>

            <FooterWidget padding="indentLarge">
              <FooterLinks links={footerLinksPrimary} />
            </FooterWidget>

            <FooterWidget padding="indentSmall">
              <FooterLinks links={footerLinksSecondary} />
            </FooterWidget>

            {/* Contact */}
            <FooterWidget fitContent>
              <h3 className="mb-4 text-[1rem]">Contact us 24/7</h3>
              <div className="mb-4 flex items-center">
                <div className="grow">
                  <ul className="mb-0">
                    <li className="mb-4">
                      <ContactLink
                        href={`tel:${contact.phone}`}
                        icon="flaticon-telephone-handle-silhouette"
                        text={contact.phone}
                      />
                    </li>
                    <li className="mb-4">
                      <ContactLink
                        href={`mailto:${contact.supportEmail}`}
                        icon="flaticon-email"
                        text={contact.supportEmail}
                      />
                    </li>
                    <li className="mb-4">
                      <p className="mb-1 font-semibold">IP Phone Support</p>
                      <ContactLink
                        href={`mailto:${contact.iptspEmail}`}
                        icon="flaticon-email"
                        text={contact.iptspEmail}
                        spaced
                      />
                    </li>
                    <li>
                      <p className="mb-1 font-semibold">Network &amp; Operations (NOC)</p>
                      <ContactLink href={`mailto:${contact.nocEmail}`} icon="flaticon-email" text={contact.nocEmail} />
                    </li>
                  </ul>

                  <div className="flex flex-wrap items-center justify-center gap-6 py-4 lg:pr-12">
                    <Certifications />
                    <div>
                      <a href="/download-icctalk">
                        <div className="flex items-center gap-4 rounded-lg bg-[#3c576d] px-6 py-1">
                          <div>
                            <i className="fa-brands fa-google-play text-[calc(1.3rem+0.6vw)] text-white xl:text-[1.75rem]" />
                          </div>
                          <div>
                            <p className="mb-0 text-[14px] text-white">Download</p>
                            <p className="-mt-2 mb-0 font-semibold text-white">ICC Talk</p>
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </FooterWidget>
          </div>

          <div className="py-6">
            <img src="/assets/img/ssl-commerz.png" alt="ssl prtners" />
          </div>
        </Container>
      </div>

      <div className="bg-heading py-[14px] max-md:py-[25px]">
        <Container>
          <div className="text-center md:text-right">
            <p className="mb-0 text-center text-border">
              Copyright © <CopyrightYear /> ICC Communication Limited. All rights reserved.
            </p>
          </div>
        </Container>
      </div>
    </AppShellFooter>
  );
}
