import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { LegalContent } from "@/components/ui/LegalContent";
import { PageBanner } from "@/components/ui/PageBanner";
import { termsAndConditions } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/terms-conditions",
  title: "ICC COMMUNICATION :: A Broadband Company",
  description:
    "ICC Communication is a leading nationwide internet service provider in Bangladesh, offering high-speed broadband, secure data solutions, IP telephony, and 24/7 customer support with extensive nationwide coverage.",
  keywords:
    "ICC Communication, internet service, broadband, Bangladesh ISP, corporate internet, IP telephony, VPN, data connectivity, SSL certificates, network solutions",
  robots: "all",
  openGraph: {
    siteName: "ICC Communication",
    title: "ICC Communication - Nationwide Internet Service Provider",
    description:
      "Providing reliable internet, secure data services, and IP telephony across Bangladesh with 24/7 support and nationwide coverage.",
  },
});

export default function TermsConditionsPage() {
  return (
    <>
      <Header variant="page" activeHref="/contact" />
      <PageBanner
        title="Terms & Conditions"
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />
      <LegalContent document={termsAndConditions} headingClassName="mb-6 md:mb-12" />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
