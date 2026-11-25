import clsx from "clsx";
import { Container } from "./Container";

type Crumb = { label: string; href?: string };

/** Inner-page banner: photo with a light fade on the left, page title and breadcrumb. */
export function PageBanner({ title, crumbs }: { title: string; crumbs: Crumb[] }) {
  return (
    <section className="relative z-[1] bg-[url('/assets/img/breadcrumb-bg.jpg')] bg-cover bg-center py-[90px] before:absolute before:inset-0 before:-z-[1] before:bg-[linear-gradient(90deg,#f2f2f2_0%,#f2f2f2_30%,rgba(0,212,255,0)_100%)] md:py-[110px] 2xl:py-[148px]">
      <Container>
        {/* Bootstrap col-md-8 / col-lg-6 content widths */}
        <div className="md:w-[calc((100%+30px)*2/3-30px)] lg:w-[calc((100%+30px)/2-30px)]">
          <h3 className="mb-[17px] text-[38px] leading-[1.1] min-[451px]:text-[42px] sm:text-[46px] md:text-[54px] lg:text-[60px]">
            {title}
          </h3>
          <nav aria-label="breadcrumb">
            <ol className="flex flex-wrap">
              {crumbs.map((crumb, i) => (
                <li
                  key={crumb.label}
                  aria-current={crumb.href ? undefined : "page"}
                  className={clsx(
                    "text-[15px] font-medium text-heading uppercase",
                    i > 0 &&
                      "flex items-center pl-[15px] before:mr-[15px] before:block before:h-[11px] before:w-[2px] before:bg-heading",
                  )}
                >
                  {crumb.href ? <a href={crumb.href}>{crumb.label}</a> : crumb.label}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </Container>
    </section>
  );
}
