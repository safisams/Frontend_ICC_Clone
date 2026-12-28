/**
 * Everything the site search can find.
 *
 * Packages, plans, services, FAQs, branches, partners and policies are read from their own data files, so editing
 * those files updates the search too. Only a new page needs an entry in `pages` below (a test checks this).
 */

import type { SearchEntry } from "@/lib/search";
import { branches } from "./branches";
import { aboutPillars, aboutTrust, brands, concerns, faqColumns, homePackages, packageFeatures, services } from "./home";
import { privacyPolicy, refundPolicy, termsAndConditions, type LegalDocument, type RichText } from "./legal";
import { footerLinksPrimary, footerLinksSecondary, mainNav } from "./navigation";
import { partnerGroups } from "./partners";
import { pabxPlanRows, smePlans, type Plan } from "./plans";
import { serviceCategories, serviceTabId, type ServiceItem } from "./services";
import { contact } from "./site";

const isExternal = (href: string) => /^https?:/.test(href);

const pages: SearchEntry[] = [
  { title: "Home", href: "/", description: "ICC Communication Limited, nationwide internet service provider" },
  {
    title: "About us",
    href: "/#about",
    description: "Our mission, vision and nationwide network",
    text: [...aboutPillars.flatMap(({ title, text }) => [title, text]), ...aboutTrust.flat()].join(" "),
  },
  { title: "Home Internet Packages", href: "/#home-packages", description: "Monthly plans for homes", text: "price broadband" },
  { title: "Our Brands", href: "/#group-services", description: brands.map(({ name }) => name).join(", ") },
  { title: "Our Services", href: "/services", description: "Internet, business solutions, IP telephony and more" },
  { title: "SME Internet", href: "/sme-internet", description: "Internet plans for small and medium businesses" },
  { title: "IP-PABX", href: "/ip-pabx", description: "Business phone system plans", text: "voip pbx call center" },
  { title: "Partners", href: "/partners", description: "Technology, transmission and telco partners" },
  {
    title: "Contact us",
    href: "/contact",
    description: "Hotline, email and branch offices",
    text: ["support help phone address", ...Object.values(contact)].join(" "),
  },
  { title: "IP Telephony Registration", href: "/reg-iptsp", description: "IPTSP registration form", text: "voip phone" },
  { title: "Download ICC Talk", href: "/download-icctalk", description: "Calling and messaging app", text: "android apk voip" },
  { title: "Resellers", href: "/resellers", description: "Reseller billing panel", text: "login" },
  { title: "BTRC Approved Tariff", href: "/btrc-approved-tariff", description: "Approved internet prices", text: "pdf rates" },
].map((page) => ({ ...page, category: "Page" }));

/** Menu and footer links to other sites (customer portal, FTP, ...). */
const externalLinks: SearchEntry[] = [
  ...new Map(
    [...mainNav, ...footerLinksPrimary, ...footerLinksSecondary]
      .flatMap((link) => [link, ...(link.children ?? [])])
      .flatMap(({ label, href, external }) =>
        href && external ? [[href, { title: label, category: "Link", href, external }] as const] : [],
      ),
  ).values(),
];

const packages: SearchEntry[] = homePackages.map(({ name, speed, price }) => ({
  title: `${name} ${speed}`,
  category: "Home package",
  href: "/#home-packages",
  description: `৳${price} / month`,
  text: packageFeatures.join(" "),
}));

const planEntries = (plans: Plan[], category: string, href: string): SearchEntry[] =>
  plans.map(({ name, price, features, cta }) => ({
    title: name,
    category,
    href,
    description: price ? `৳${price} / month` : cta,
    text: features.join(" "),
  }));

const serviceText = ({ term, text, links = [], items = [] }: ServiceItem): string =>
  [term, text, ...links, ...items.map(serviceText)].filter(Boolean).join(" ");

const serviceEntries: SearchEntry[] = [
  ...services.map(({ title, text }) => ({ title, category: "Service", href: "/#services", description: text })),
  ...serviceCategories.flatMap((category) =>
    category.tabs.map((tab) => ({
      title: `${category.label}: ${tab.label}`,
      category: "Service",
      href: `/services#${serviceTabId(category, tab)}`,
      description: tab.intro,
      text: [
        ...tab.sections.flatMap(({ title, items }) => [title, ...items.map(serviceText)]),
        ...(tab.highlights ?? []),
      ].join(" "),
    })),
  ),
];

/** The FAQ answers contain literal markdown ("**bold**", "[label](url)"). */
const stripMarkdown = (text: string) => text.replace(/\*\*/g, "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const faqs: SearchEntry[] = faqColumns
  .flatMap(({ items }) => items)
  .map(({ id, question, answer }) => ({
    title: question,
    category: "FAQ",
    href: `/#${id}`,
    description: stripMarkdown(answer),
  }));

const branchEntries: SearchEntry[] = branches.map(({ name, address, phones }) => ({
  title: name,
  category: "Branch",
  href: "/contact",
  description: `${address} ${phones.join(", ")}`,
}));

const companies: SearchEntry[] = [
  ...brands.map(({ name, href, description }) => ({ title: name, category: "Brand", href, description })),
  ...concerns.map(({ name, href }) => ({ title: name, category: "Concern", href })),
].map((company) => ({ ...company, external: isExternal(company.href) }));

const partners: SearchEntry[] = partnerGroups.flatMap(({ title, partners }) =>
  partners.map(({ name }) => ({ title: name, category: "Partner", href: "/partners", description: title })),
);

const plainText = (text: RichText) =>
  typeof text === "string" ? text : text.map((part) => (typeof part === "string" ? part : part.label)).join("");

/** One entry for the page (text before the first heading) and one per heading. */
function policyEntries(title: string, href: string, { blocks }: LegalDocument): SearchEntry[] {
  const sections: { title: string; paragraphs: string[] }[] = [{ title, paragraphs: [] }];
  for (const { type, text } of blocks) {
    if (type === "heading") sections.push({ title: `${title}: ${plainText(text)}`, paragraphs: [] });
    else sections[sections.length - 1].paragraphs.push(plainText(text));
  }
  return sections.map(({ title, paragraphs: [description, ...rest] }) => ({
    title,
    category: "Policy",
    href,
    description,
    text: rest.join(" "),
  }));
}

export const searchEntries: SearchEntry[] = [
  ...pages,
  ...packages,
  ...planEntries(smePlans, "SME plan", "/sme-internet"),
  ...planEntries(pabxPlanRows.flat(), "IP-PABX plan", "/ip-pabx"),
  ...serviceEntries,
  ...faqs,
  ...branchEntries,
  ...companies,
  ...partners,
  ...externalLinks,
  ...policyEntries("Privacy Policy", "/privacy-policy", privacyPolicy),
  ...policyEntries("Return & Refund Policy", "/refund-policy", refundPolicy),
  ...policyEntries("Terms and Conditions", "/terms-conditions", termsAndConditions),
];
