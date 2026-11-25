import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { EmbedFrame } from "@/components/ui/EmbedFrame";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/btrc-approved-tariff",
  title: "BTRC Approved Tariffs | ICC Communication Ltd",
  description:
    "View the official BTRC-approved internet tariff plans for ICC Communication Ltd, including broadband pricing and corporate packages.",
  keywords:
    "BTRC approved tariff, ICC internet packages, broadband pricing Bangladesh, internet rates, government approved ISP pricing",
  robots: "index, follow",
  openGraph: {
    type: "article",
    description:
      "Browse the BTRC-approved broadband internet tariffs for ICC Communication Ltd, applicable for residential and corporate users across Bangladesh.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BTRC Approved Internet Tariffs - ICC Communication Ltd",
    description: "Official BTRC-approved tariff sheet for ICC Communication broadband packages.",
  },
});

export default function BtrcApprovedTariffPage() {
  return (
    <>
      <Header variant="page" activeHref="/contact" />
      <EmbedFrame src="/assets/docs/btrc-approved-tariff.pdf" title="BTRC approved tariff" className="h-[3500px]" />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
