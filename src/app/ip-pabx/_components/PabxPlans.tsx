import { Container } from "@/components/ui/Container";
import { PlanCard } from "@/components/ui/PlanCard";
import { pabxPlanRows } from "@/data/plans";

export function PabxPlans() {
  return (
    <section className="py-15 lg:py-25">
      <Container>
        <h2 className="mb-10 text-center lg:mb-12">IP-PABX Solutions</h2>

        {/* The original's second row sits 88px below the first (3rem margin + 40px gutter) */}
        <div className="flex flex-col gap-y-[88px]">
          {pabxPlanRows.map((row, i) => (
            <div key={i} className="flex flex-wrap gap-x-[30px] gap-y-10">
              {row.map((plan) => (
                <div key={plan.name} className="w-full xl:w-[calc((100%-60px)/3)]">
                  <PlanCard {...plan} titleSize="medium" ctaHoverClassName="hover:bg-[#17722b]" fill />
                </div>
              ))}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
