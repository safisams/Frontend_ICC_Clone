import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { PageBanner } from "@/components/ui/PageBanner";
import { pageMetadata } from "@/lib/metadata";
import { PartnerGroups } from "./_components/PartnerGroups";

// The original Partners page reuses the contact page's description and social text.
export const metadata = pageMetadata({
  path: "/partners",
  title: "Partners | ICC Communication Ltd",
  description:
    "Need support or want to get connected? Contact ICC Communication Ltd for internet services, IP telephony, and technical support. We're available 24/7 nationwide.",
  keywords:
    "contact ICC, ICC support, ICC office location, broadband customer care, ISP contact Bangladesh, internet help desk, IP telephony support, ICC helpline, 24/7 support",
  robots: "index, follow",
  openGraph: {
    title: "Contact Us | ICC Communication Ltd",
    description:
      "Reach out to ICC Communication for internet service inquiries, business solutions, and technical support. Our team is here for you 24/7 across Bangladesh.",
  },
  twitter: {
    title: "Contact ICC Communication Ltd",
    description: "Get in touch with ICC for internet services, business connectivity, or support.",
  },
});

export default function PartnersPage() {
  return (
    <>
      <Header variant="page" activeHref="/partners" />
      <PageBanner title="Partners" crumbs={[{ label: "Home", href: "/" }, { label: "Partners" }]} />
      <PartnerGroups />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
