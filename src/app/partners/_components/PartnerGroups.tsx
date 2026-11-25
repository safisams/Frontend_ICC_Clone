import { Container } from "@/components/ui/Container";
import { LogoGrid } from "@/components/ui/LogoGrid";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { partnerGroups } from "@/data/partners";

// The original gives the first and last groups extra outer padding from 992px up.
const groupPadding = ["py-12 lg:pt-25", "py-12 lg:py-20", "py-12 lg:pb-25"];

export function PartnerGroups() {
  return partnerGroups.map((group, i) => (
    <section key={group.title} className={groupPadding[i]}>
      <Container>
        <div className="mb-12 text-center">
          <SectionTitle>{group.title}</SectionTitle>
          <p className="text-[1.25rem] font-light">{group.intro}</p>
        </div>
        <LogoGrid items={group.partners} />
      </Container>
    </section>
  ));
}
