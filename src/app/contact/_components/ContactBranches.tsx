import { Fragment } from "react";
import { Container } from "@/components/ui/Container";
import { branches, type Branch } from "@/data/branches";
import { Icon } from "@/components/ui/Icon";

function BranchCard({ name, address, phones }: Branch) {
  return (
    <div className="h-full rounded-2xl bg-white p-6 shadow-[0_0.125rem_0.25rem_rgba(0,0,0,0.075)]">
      <h2 className="mb-6 text-[calc(1.275rem+0.3vw)] text-primary xl:text-[1.5rem]">
        <i className="fa-solid fa-building mr-2" />
        {name}
      </h2>
      <ul>
        <li className="mb-2">
          <Icon name="flaticon-pin" className="mr-2 text-primary" /> Address: {address}
        </li>
        <li>
          <Icon name="flaticon-telephone-handle-silhouette" className="mr-2 text-primary" />
          For service/support:{" "}
          {phones.map((phone, i) => (
            <Fragment key={phone}>
              {i > 0 && " "}
              <a className="text-secondary hover:text-secondary" href={`tel:${phone}`}>
                {phone}
                {i < phones.length - 1 && ","}
              </a>
            </Fragment>
          ))}
        </li>
      </ul>
    </div>
  );
}

/** "Our Branches & Contact Details": one card per service office, 1/2/3 per row. */
export function ContactBranches() {
  return (
    <Container className="pb-20">
      <h2 className="mb-6 text-center text-[calc(1.425rem+2.1vw)] leading-[1.2] font-medium text-black max-sm:text-[1.5rem] lg:mb-10 xl:text-[3rem]">
        Our Branches &amp; Contact Details
      </h2>
      <div className="flex flex-wrap gap-x-[30px] gap-y-6">
        {branches.map((branch) => (
          <div key={branch.name} className="w-full md:w-[calc((100%-30px)/2)] 2xl:w-[calc((100%-60px)/3)]">
            <BranchCard {...branch} />
          </div>
        ))}
      </div>
    </Container>
  );
}
