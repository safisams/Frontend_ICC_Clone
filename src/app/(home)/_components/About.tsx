import { Container } from "@/components/ui/Container";
import { SectionIntro, SectionTitle } from "@/components/ui/SectionHeading";
import { aboutPillars, aboutStats, aboutTrust } from "@/data/home";
import { StatCard } from "./StatCard";

export function About() {
  return (
    <section id="about" className="bg-surface py-12 lg:py-20">
      <Container>
        <header className="mb-6 text-center lg:mb-12">
          <SectionTitle>Building Reliable Connectivity Across Bangladesh</SectionTitle>
          <SectionIntro>
            A licensed nationwide Internet Service Provider delivering secure, high-performance connectivity since 2010
          </SectionIntro>
        </header>

        <div className="mb-6 flex flex-wrap gap-x-[30px] gap-y-6 text-center lg:mb-12">
          {aboutStats.map((stat) => (
            <div key={stat.label} className="w-[calc((100%-30px)/2)] lg:w-[calc((100%-90px)/4)]">
              <StatCard {...stat} />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center lg:gap-x-[30px] lg:gap-y-12">
          <div className="w-full lg:w-[calc((100%-30px)/2)]">
            <h3 className="mb-4 text-[1.4rem] text-heading">Who We Are</h3>
            <p>
              Established in 2010, ICC Communication Limited is a Bangladesh Telecommunications Regulatory Commission
              (BTRC) licensed nationwide Internet Service Provider. We deliver carrier-grade connectivity solutions for
              homes, enterprises, financial institutions, and government organizations.
            </p>
            <p>
              Our redundant backbone infrastructure, Multiple Points of Presence (PoPs), and fully staffed 24/7 Network
              Operations Center ensure uninterrupted service, low latency, and enterprise-level reliability across
              fiber, wireless, and satellite networks.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4">
              {aboutTrust.map((group) => (
                <ul key={group[0]}>
                  {group.map((item) => (
                    <li key={item} className="mb-2 font-medium text-body">
                      ✔ {item}
                    </li>
                  ))}
                </ul>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {aboutPillars.map(({ title, text }) => (
                <div key={title}>
                  <h4 className="text-[1.1rem] text-heading">{title}</h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-[calc((100%-30px)/2)]">
            <img
              src="/assets/img/about.jpg"
              alt="ICC Communication network infrastructure"
              loading="lazy"
              className="rounded-2xl shadow-[0_20px_40px_rgba(0,0,0,0.08)]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
