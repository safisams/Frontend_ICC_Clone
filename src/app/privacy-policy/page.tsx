import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { LegalContent } from "@/components/ui/LegalContent";
import { PageBanner } from "@/components/ui/PageBanner";
import { privacyPolicy } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/privacy-policy",
  title: "Privacy Policy | ICC Communication Ltd",
  description:
    "Read the privacy policy of ICC Communication Ltd to understand how we collect, use, and protect your personal data and information when you use our services or visit our website.",
  keywords: "Privacy Policy, ICC Communication, data protection, personal data, customer privacy, Bangladesh ISP privacy",
  robots: "index, follow",
  openGraph: {
    type: "article",
    description:
      "Learn how ICC Communication Ltd protects your personal information and ensures safe and secure use of our broadband, IP telephony, and connectivity services.",
  },
  twitter: {
    title: "Privacy Policy - ICC Communication Ltd",
    description: "Our commitment to your privacy. Read how ICC Communication Ltd collects and uses customer data.",
  },
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header variant="page" activeHref="/contact" />
      <PageBanner title="Privacy Policy" crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <LegalContent document={privacyPolicy} />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
