import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { PageBanner } from "@/components/ui/PageBanner";
import { pageMetadata } from "@/lib/metadata";
import { SmePlans } from "./_components/SmePlans";

export const metadata = pageMetadata({
  path: "/sme-internet",
  title: "SME Internet Packages | ICC Communication Ltd",
  description:
    "Browse SME internet packages from ICC Communication Ltd, designed for small and medium businesses across Bangladesh. Get reliable, fast, and affordable broadband plans with 24/7 support.",
  keywords:
    "SME internet, business broadband Bangladesh, ICC SME plans, corporate internet, small business ISP, ICC packages, internet for office, business internet provider",
  openGraph: {
    description:
      "Affordable and reliable internet packages for small and medium enterprises. ICC Communication provides tailored broadband solutions for business growth.",
  },
  twitter: {
    title: "SME Internet Packages - ICC Communication Ltd",
    description:
      "Explore internet packages for SMEs with stable connectivity and expert support.",
  },
});

export default function SmeInternetPage() {
  return (
    <>
      <Header variant="page" />
      <PageBanner title="SME Internet" crumbs={[{ label: "Home", href: "/" }, { label: "SME Internet" }]} />
      <SmePlans />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
