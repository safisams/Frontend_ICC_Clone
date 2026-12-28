"use client";

import { Tabs } from "@mantine/core";
import clsx from "clsx";
import { Fragment } from "react";
import { Container } from "@/components/ui/Container";
import { REGISTER_URL, serviceCategories, serviceTabId, type ServiceCategory, type ServiceItem, type ServiceTab } from "@/data/services";
import { useHashTarget } from "@/lib/useHashTarget";

const focusRing = "focus-visible:shadow-[0_0_0_0.25rem_rgba(27,134,51,0.25)] focus-visible:outline-0";

// Top row: green pills.
const pillClass = clsx(
  "block rounded-[6px] px-4 py-2 text-start text-[16px] leading-6 text-primary transition-colors duration-150 ease-in-out",
  "hover:not-data-active:text-[#166b29] data-active:bg-primary data-active:text-white",
  focusRing,
);

// Side tabs: a grey vertical list from 992px, an underlined row below it.
const sideTabClass = clsx(
  "block rounded-[6px] px-4 py-2 text-start text-[16px] leading-6 text-secondary transition-colors duration-150 ease-in-out",
  "lg:w-full lg:rounded-none lg:data-active:bg-secondary lg:data-active:text-white",
  "upto-lg:data-active:rounded-none upto-lg:data-active:border-b-2 upto-lg:data-active:border-primary upto-lg:data-active:font-semibold upto-lg:data-active:text-primary",
  focusRing,
);

// Browser default markers per nesting level (disc, circle, square).
const markers = ["list-disc", "list-[circle]", "list-[square]"];

function ServiceList({ items, depth = 0 }: { items: ServiceItem[]; depth?: number }) {
  return (
    <ul className={clsx("ml-6", markers[depth], depth === 0 && "mb-10")}>
      {items.map((item, i) => (
        <li key={item.term ?? item.text ?? i} className={clsx("mb-2", item.spaceAbove && "mt-2")}>
          {item.term && <span className="font-medium">{item.term}</span>}
          {item.text && (item.term ? ` ${item.text}` : item.text)}
          {item.links?.map((label, j) => (
            <Fragment key={label}>
              {j === 0 ? " " : ", "}
              <a href={REGISTER_URL} target="_blank">
                {label}
              </a>
            </Fragment>
          ))}
          {item.after && ` ${item.after}`}
          {item.items && <ServiceList items={item.items} depth={depth + 1} />}
        </li>
      ))}
    </ul>
  );
}

function ServiceTabContent({ tab }: { tab: ServiceTab }) {
  return (
    <>
      {tab.intro && <p>{tab.intro}</p>}

      {tab.sections.map((section) => (
        <Fragment key={section.title}>
          <h2 className="text-[16px]">{section.title}</h2>
          <ServiceList items={section.items} />
        </Fragment>
      ))}

      {tab.highlights && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <tbody className="align-top">
              <tr className="border-y border-[#dee2e6]">
                {tab.highlights.map((highlight) => (
                  <td key={highlight} className="border-x border-[#dee2e6] bg-white p-2 text-center text-black">
                    {highlight}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {tab.note && <p>{tab.note}</p>}
    </>
  );
}

const tabIds = serviceCategories.flatMap((category) => category.tabs.map((tab) => serviceTabId(category, tab)));

/** "Comprehensive Digital & Connectivity Solutions": category pills, each with its own side tabs. "/services#<tab id>" opens a tab. */
export function ServicesCatalog() {
  const linked = useHashTarget(tabIds, "services");
  const linkedTab = (category: ServiceCategory) => category.tabs.find((tab) => serviceTabId(category, tab) === linked);
  const openCategory = serviceCategories.find(linkedTab) ?? serviceCategories[0];

  return (
    <section id="services" className="bg-light py-6 lg:py-15">
      <Container>
        <h2 className="mb-10 text-center">Comprehensive Digital &amp; Connectivity Solutions</h2>

        {/* The key starts the tabs over with the linked tab open */}
        <Tabs key={linked} unstyled keepMountedMode="display-none" defaultValue={openCategory.label}>
          <Tabs.List className="mb-6 flex flex-wrap justify-center lg:mb-12">
            {serviceCategories.map((category) => (
              <Tabs.Tab key={category.label} value={category.label} className={pillClass}>
                {category.label}
              </Tabs.Tab>
            ))}
          </Tabs.List>

          {serviceCategories.map((category) => (
            <Tabs.Panel key={category.label} value={category.label} className="animate-tab-fade motion-reduce:animate-none">
              <Tabs
                unstyled
                keepMountedMode="display-none"
                orientation="vertical"
                defaultValue={(linkedTab(category) ?? category.tabs[0]).label}
                className="lg:flex lg:items-start"
              >
                <Tabs.List className="flex flex-wrap upto-lg:mb-6 lg:mr-12 lg:block lg:min-w-[220px]">
                  {category.tabs.map((tab) => (
                    <Tabs.Tab key={tab.label} value={tab.label} className={sideTabClass}>
                      {tab.label}
                    </Tabs.Tab>
                  ))}
                </Tabs.List>

                <div>
                  {category.tabs.map((tab) => (
                    <Tabs.Panel key={tab.label} value={tab.label} className="animate-tab-fade motion-reduce:animate-none">
                      <ServiceTabContent tab={tab} />
                    </Tabs.Panel>
                  ))}
                </div>
              </Tabs>
            </Tabs.Panel>
          ))}
        </Tabs>
      </Container>
    </section>
  );
}
