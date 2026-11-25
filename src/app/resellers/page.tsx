import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { EmbedFrame } from "@/components/ui/EmbedFrame";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  path: "/resellers",
  title: "Reseller Login | ICC Communication Ltd",
  description:
    "Authorized access for ICC Communication resellers. Log in to manage accounts, monitor usage, and support customers through your dedicated panel.",
  keywords:
    "ICC reseller login, ICC admin panel, ISP reseller portal, internet account management, ICC Communication panel",
  robots: "noindex, nofollow",
  openGraph: {
    title: "Reseller Panel | ICC Communication Ltd",
    description:
      "Access ICC Communication’s reseller panel to manage services and client accounts. Authorized users only.",
  },
  twitter: {
    title: "ICC Reseller Login Panel",
    description: "Login access for ICC Communication resellers to manage accounts and services.",
  },
});

export default function ResellersPage() {
  return (
    <>
      {/* The original highlights "contacts" in the menu on this page */}
      <Header variant="page" activeHref="/contact" />
      <EmbedFrame
        src="https://billing.iccbd.com/"
        title="ICC reseller billing panel"
        wrapperClassName="pt-12"
        className="h-[800px]"
      />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
