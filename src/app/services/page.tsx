import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { PageBanner } from "@/components/ui/PageBanner";
import { pageMetadata } from "@/lib/metadata";
import { ServicesCatalog } from "./_components/ServicesCatalog";

export const metadata = pageMetadata({
  path: "/services",
  title: "Our Services | ICC Communication Ltd",
  description:
    "Explore ICC Communication’s full range of services including high-speed broadband internet, IP telephony, corporate connectivity, VPN, and nationwide network solutions.",
  keywords:
    "ICC services, internet packages, broadband Bangladesh, VoIP solutions, IP telephony, corporate connectivity, fiber internet, wireless broadband, MPLS VPN, ISP Bangladesh",
  openGraph: {
    description:
      "Discover all ICC Communication services — broadband internet, IP telephony, corporate VPN, secure data solutions, and more. Powered by nationwide infrastructure.",
  },
  twitter: {
    title: "Explore Our Services - ICC Communication Ltd",
    description:
      "From home internet to enterprise connectivity — ICC offers future-ready digital services across Bangladesh.",
  },
});

export default function ServicesPage() {
  return (
    <>
      {/* The original highlights "contacts" in the menu on this page */}
      <Header variant="page" activeHref="/contact" />
      <PageBanner title="Our Services" crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]} />
      <ServicesCatalog />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
