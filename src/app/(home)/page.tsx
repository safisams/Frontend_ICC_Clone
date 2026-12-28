import { SiteShell } from "@/components/layout/SiteShell";
import { About } from "./_components/About";
import { Brands } from "./_components/Brands";
import { Concerns } from "./_components/Concerns";
import { Faq } from "./_components/Faq";
import { Hero } from "./_components/Hero";
import { Packages } from "./_components/Packages";
import { Services } from "./_components/Services";

export default function HomePage() {
  return (
    <SiteShell headerVariant="overlay" activeHref="/">
      <Hero />
      <Packages />
      <Brands />
      <About />
      <Services />
      <Faq />
      <Concerns />
    </SiteShell>
  );
}
