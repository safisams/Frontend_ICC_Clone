import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { LegalContent } from "@/components/ui/LegalContent";
import { PageBanner } from "@/components/ui/PageBanner";
import { refundPolicy } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/refund-policy",
  title: "Refund Policy | ICC Communication Ltd",
  description:
    "ICC Communication Ltd currently does not offer refunds. Read our refund policy to understand the terms regarding service cancellations and payments.",
  keywords: "refund policy, ICC refund, cancellation policy, ISP billing, no refund policy, internet service terms",
  robots: "index, follow",
  openGraph: {
    type: "article",
    description:
      "Learn about our refund and cancellation policy. ICC Communication Ltd does not issue refunds once services are active or delivered.",
  },
  twitter: {
    title: "Refund Policy - ICC Communication Ltd",
    description: "No refunds are issued once internet or related services are activated. View our refund terms here.",
  },
});

export default function RefundPolicyPage() {
  return (
    <>
      <Header variant="page" activeHref="/contact" />
      <PageBanner title="Refund Policy" crumbs={[{ label: "Home", href: "/" }, { label: "Refund Policy" }]} />
      <LegalContent document={refundPolicy} className="mt-12 mb-12 md:mb-25" />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
