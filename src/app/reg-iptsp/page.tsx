import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { EmbedFrame } from "@/components/ui/EmbedFrame";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/reg-iptsp",
  title: "IPTSP Registration Form | ICC Communication Ltd",
  description:
    "Register for IP Telephony services with ICC Communication Ltd. Fill out the IPTSP registration form to get started with secure and reliable IP-based voice communication.",
  keywords:
    "IPTSP registration, IP telephony Bangladesh, ICC voice services, VoIP registration, IP phone, internet telephony, IP communication, ICC Communication",
  openGraph: {
    description:
      "Submit your details to apply for IP Telephony (IPTSP) services. ICC Communication provides reliable VoIP connectivity and telephony solutions across Bangladesh.",
  },
  twitter: {
    title: "IPTSP Registration - ICC Communication Ltd",
    description:
      "Apply online for IP telephony services from ICC Communication Ltd. Secure and flexible IPTSP solutions.",
  },
});

export default function RegIptspPage() {
  return (
    <>
      {/* The original highlights "contacts" in the menu on this page */}
      <Header variant="page" activeHref="/contact" />
      <EmbedFrame
        src="https://iccfios.net/icc-form/"
        title="IPTSP registration form"
        wrapperClassName="pt-12"
        className="h-[800px]"
      />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
