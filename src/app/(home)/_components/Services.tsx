import { Container } from "@/components/ui/Container";
import { ThemeButton } from "@/components/ui/ThemeButton";
import { services } from "@/data/home";
import { ServiceCard } from "./ServiceCard";

export function Services() {
  return (
    <section id="services" className="bg-light py-12 lg:py-20">
      <Container>
        <header className="mb-6 text-center lg:mb-15">
          <h2 className="mb-4">Business Connectivity, Communication & Digital Services</h2>
          <p className="mx-auto max-w-[720px] text-body">
            ICC Communication Limited delivers structured business solutions and essential digital services built on
            secure, nationwide infrastructure.
          </p>
        </header>

        <h3 className="mb-6 text-[1.4rem] font-semibold text-heading">Business Services & Solutions</h3>

        {/* Same 30px gap between columns and rows */}
        <div className="flex flex-wrap gap-[30px]">
          {services.map((service) => (
            <div key={service.title} className="flex w-full md:w-[calc((100%-30px)/2)] xl:w-[calc((100%-90px)/4)]">
              <ServiceCard {...service} />
            </div>
          ))}
        </div>

        <div className="mt-6 text-center lg:mt-15">
          <ThemeButton href="/services" hoverBgClassName="hover:bg-primary" className="px-6! py-2!">
            View Detailed Services
          </ThemeButton>
        </div>
      </Container>
    </section>
  );
}
