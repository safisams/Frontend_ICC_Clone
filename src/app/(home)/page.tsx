import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { About } from "./_components/About";
import { Brands } from "./_components/Brands";
import { Concerns } from "./_components/Concerns";
import { Faq } from "./_components/Faq";
import { Hero } from "./_components/Hero";
import { Packages } from "./_components/Packages";
import { Services } from "./_components/Services";

export default function HomePage() {
  return (
    <>
      <section className="relative">
        <Header activeHref="/" />
        <Hero />
      </section>
      <Packages />
      <Brands />
      <About />
      <Services />
      <Faq />
      <Concerns />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
