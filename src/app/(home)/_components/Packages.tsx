import { Container } from "@/components/ui/Container";
import { SectionIntro, SectionTitle } from "@/components/ui/SectionHeading";
import { homePackages } from "@/data/home";
import { PackageCard } from "./PackageCard";

export function Packages() {
  return (
    <section id="home-packages" className="bg-surface py-12 lg:py-20">
      <Container>
        <div className="mx-auto mb-6 max-w-[760px] text-center lg:mb-15">
          <span className="inline-flex items-center justify-center rounded-full border border-[rgba(12,16,32,0.08)] bg-white px-[0.9rem] py-[0.45rem] text-[0.82rem] font-bold tracking-[0.08em] text-primary uppercase">
            Home Internet Packages
          </span>
          <SectionTitle className="my-4">Choose the speed that fits your home</SectionTitle>
          <SectionIntro>Minimal, transparent monthly plans from 20 Mbps to 300 Mbps.</SectionIntro>
        </div>

        <div className="flex flex-wrap justify-center gap-x-[30px] gap-y-6">
          {homePackages.map((pkg) => (
            <div key={pkg.name} className="w-full md:w-[calc((100%-30px)/2)] xl:w-[calc((100%-90px)/4)]">
              <PackageCard {...pkg} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
