import { Container } from "@/components/ui/Container";
import { PlanCard } from "@/components/ui/PlanCard";
import { smePlans } from "@/data/plans";

export function SmePlans() {
  return (
    <section className="bg-light py-15 lg:py-25">
      <Container>
        <div className="mb-10 text-center text-heading lg:mb-15">
          <h2 className="relative mb-0 pb-4 font-semibold">Reliable SME Internet Solutions</h2>
          <p className="pt-2">
            Empowering Enterprises with high-speed, secure, and uninterrupted <br className="hidden lg:flex" />{" "}
            internet connectivity tailored for business success.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-[30px] gap-y-10">
          {smePlans.map((plan) => (
            <div key={plan.name} className="w-full md:w-[calc((100%-30px)/2)] xl:w-[calc((100%-90px)/4)]">
              <PlanCard {...plan} titleSize="large" ctaHoverClassName="hover:bg-[#5c636a]" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
