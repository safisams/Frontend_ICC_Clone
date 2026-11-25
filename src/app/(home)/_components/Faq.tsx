import { Container } from "@/components/ui/Container";
import { faqColumns } from "@/data/home";
import { FaqAccordion } from "./FaqAccordion";

export function Faq() {
  return (
    <section className="py-10 lg:py-15">
      <Container>
        <div className="mb-6 text-center lg:mb-10">
          <h2>Frequently Asked Questions</h2>
          <p>Find answers to common queries about our services, connectivity, and support.</p>
        </div>

        <div className="flex flex-wrap lg:flex-nowrap lg:gap-x-[30px]">
          {faqColumns.map((column) => (
            <div key={column.defaultOpen} className="w-full lg:w-[calc((100%-30px)/2)]">
              <FaqAccordion items={column.items} defaultOpen={column.defaultOpen} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
