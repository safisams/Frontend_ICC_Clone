import { Container } from "@/components/ui/Container";
import { LogoGrid } from "@/components/ui/LogoGrid";
import { SectionTitle } from "@/components/ui/SectionHeading";
import { concerns } from "@/data/home";

export function Concerns() {
  return (
    <section className="border-b border-[#dee2e6] py-12 lg:py-20">
      <Container>
        <div className="mb-12">
          <SectionTitle>Our Concerns</SectionTitle>
          <p className="text-[1.25rem] font-light">
            Our concerns operate across connectivity and digital services, supporting diverse customer and business
            requirements.
          </p>
        </div>

        <LogoGrid items={concerns} />
      </Container>
    </section>
  );
}
