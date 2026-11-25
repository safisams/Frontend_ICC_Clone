import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { EmbedFrame } from "@/components/ui/EmbedFrame";
import { PageBanner } from "@/components/ui/PageBanner";
import { pageMetadata } from "@/lib/metadata";
import { ContactBranches } from "./_components/ContactBranches";
import { HotlineCard } from "./_components/HotlineCard";

const MAP_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3649.740134491305!2d90.37445511498282!3d23.827838084551317!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c6cb7ce920cf%3A0x531616f9955567ac!2sICC+Communication!5e0!3m2!1sen!2sbd!4v1527487869018";

export const metadata = pageMetadata({
  path: "/contact",
  title: "Contact Us | ICC Communication Ltd",
  description:
    "Need support or want to get connected? Contact ICC Communication Ltd for internet services, IP telephony, and technical support. We're available 24/7 nationwide.",
  keywords:
    "contact ICC, ICC support, ICC office location, broadband customer care, ISP contact Bangladesh, internet help desk, IP telephony support, ICC helpline, 24/7 support",
  robots: "index, follow",
  openGraph: {
    description:
      "Reach out to ICC Communication for internet service inquiries, business solutions, and technical support. Our team is here for you 24/7 across Bangladesh.",
  },
  twitter: {
    title: "Contact ICC Communication Ltd",
    description: "Get in touch with ICC for internet services, business connectivity, or support.",
  },
});

export default function ContactPage() {
  return (
    <>
      <Header variant="page" activeHref="/contact" />
      <PageBanner title="Contact us" crumbs={[{ label: "Home", href: "/" }, { label: "Contact us" }]} />
      <div className="bg-light pt-12 lg:pt-20">
        <HotlineCard />
        <ContactBranches />
      </div>
      <EmbedFrame
        src={MAP_URL}
        title="ICC Communication on Google Maps"
        className="h-[450px]"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
