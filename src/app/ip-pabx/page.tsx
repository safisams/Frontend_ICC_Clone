import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { PageBanner } from "@/components/ui/PageBanner";
import { pageMetadata } from "@/lib/metadata";
import { PabxPlans } from "./_components/PabxPlans";

export const metadata = pageMetadata({
  path: "/ip-pabx",
  title: "IP-PABX Packages | ICC Communication Ltd",
  description:
    "Explore flexible and scalable IP-PABX packages from ICC Communication Ltd, ideal for businesses seeking VoIP solutions, call routing, and seamless communication across Bangladesh.",
  keywords:
    "IP-PABX Bangladesh, ICC PABX, VoIP solutions, business phone system, hosted PBX, SIP trunk, telephony services, call center setup, corporate communication",
  openGraph: {
    description:
      "Discover IP-PABX solutions by ICC Communication for reliable VoIP-based communication with advanced call management and integration features.",
  },
  twitter: {
    card: "summary_large_image",
    title: "IP-PABX Solutions - ICC Communication Ltd",
    description:
      "Reliable IP-PABX packages and VoIP systems tailored for business communication.",
  },
});

export default function IpPabxPage() {
  return (
    <>
      <Header variant="page" />
      <PageBanner title="IP-PABX" crumbs={[{ label: "Home", href: "/" }, { label: "IP-PABX" }]} />
      <PabxPlans />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
