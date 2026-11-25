import { whatsappLink } from "./site";

export type NavLink = {
  label: string;
  href?: string;
  external?: boolean;
  children?: NavLink[];
};

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About us", href: "/#about" },
  { label: "Packages", href: "/#home-packages" },
  { label: "BRANDS", href: "/#group-services" },
  {
    label: "Solutions & Services",
    href: "/#services",
    children: [
      { label: "SME", href: "/sme-internet" },
      { label: "IP-PABX", href: "/ip-pabx" },
    ],
  },
  {
    label: "Customer Care",
    // Listed as plain text, not links
    children: [
      { label: "Graph" },
      { label: "Resellers" },
      { label: "Portal" },
      { label: "IP Telephony Registration" },
    ],
  },
  { label: "FTP", href: "http://10.16.100.244/", external: true },
  { label: "Registration", href: whatsappLink(), external: true },
  { label: "Partners", href: "/partners" },
  { label: "contacts", href: "/contact" },
];

export const footerLinksPrimary: NavLink[] = [
  { label: "About us", href: "/#about" },
  { label: "Packages", href: "/#home-packages" },
  { label: "Brands", href: "/#group-services" },
  { label: "Services", href: "/#services" },
  { label: "SME", href: "/sme-internet" },
  { label: "IP-PABX", href: "/ip-pabx" },
  { label: "FTP", href: "http://10.16.100.244/", external: true },
  { label: "Registration", href: whatsappLink(), external: true },
  { label: "IP Telephony Registration", href: "/reg-iptsp" },
];

export const footerLinksSecondary: (NavLink & { bold?: boolean })[] = [
  { label: "Graph", href: "http://graph.icccommunication.com/cacti/", external: true },
  { label: "Resellers", href: "/resellers" },
  { label: "Portal", href: "https://portal.iccbd.com/customer/login", external: true },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Return & Refund Policy", href: "/refund-policy" },
  { label: "Terms and Conditions", href: "/terms-conditions" },
  { label: "BTRC Approved Tariff", href: "/btrc-approved-tariff", bold: true },
  { label: "Partners", href: "/partners" },
  { label: "Contacts", href: "/contact" },
];
