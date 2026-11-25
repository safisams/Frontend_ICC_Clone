import { Container } from "@/components/ui/Container";
import { brands } from "@/data/home";
import { BrandCard } from "./BrandCard";

export function Brands() {
  return (
    <section id="group-services" className="py-12 lg:py-25">
      <Container fluid>
        <header className="mb-6 text-center md:mb-12">
          <h2 className="mb-1 text-[calc(1.425rem+2.1vw)] leading-[1.2] font-light text-heading max-sm:text-[1.5rem] xl:text-[3rem]">
            Choose the Right ICC Service for You
          </h2>
          <p className="text-body">
            ICC Communication operates multiple specialized brands. Select the service that best fits your needs to
            explore plans and pricing.
          </p>
        </header>

        <div className="flex flex-wrap justify-center gap-x-[30px] gap-y-6">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="w-full max-w-[430px] md:w-[calc((100%-30px)/2)] lg:w-[calc((100%-60px)/3)] 3xl:w-[calc((100%-90px)/4)]"
            >
              <BrandCard {...brand} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
