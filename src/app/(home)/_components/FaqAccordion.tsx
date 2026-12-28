"use client";

import { Accordion } from "@mantine/core";
import { useState } from "react";
import type { Faq } from "@/data/home";
import { useHashTarget } from "@/lib/useHashTarget";

type FaqAccordionProps = { items: Faq[]; defaultOpen: string };

/** One FAQ column. A link to an item's id (e.g. "/#faq3", used by the site search) opens that item. */
export function FaqAccordion({ items, defaultOpen }: FaqAccordionProps) {
  const linked = useHashTarget(items.map(({ id }) => id));
  // The key starts the accordion over with the linked item open
  return <FaqItems key={linked} items={items} defaultOpen={linked ?? defaultOpen} />;
}

/** Only one item per column can be open, like the original Bootstrap accordion. */
function FaqItems({ items, defaultOpen }: FaqAccordionProps) {
  const [openItem, setOpenItem] = useState<string | null>(defaultOpen);

  return (
    <Accordion
      unstyled
      order={2}
      value={openItem}
      onChange={setOpenItem}
      chevronPosition="left"
      disableChevronRotation
      transitionDuration={350}
      classNames={{
        item: "bg-transparent text-dark-text",
        itemTitle: "mb-0",
        control:
          "flex w-full items-center bg-transparent px-[25px] py-[17px] text-left text-[18px] leading-[1.45] font-normal text-heading max-md:items-baseline max-sm:px-[10px]",
        chevron: "mr-[25px] shrink-0 text-[16px]",
        content: "px-[25px] pt-[13px] pb-[30px] leading-[1.75]",
      }}
    >
      {items.map(({ id, question, answer }) => (
        <Accordion.Item key={id} id={id} value={id} className="scroll-mt-[120px]">
          <Accordion.Control chevron={<i className={`fa-solid ${openItem === id ? "fa-minus" : "fa-plus"}`} />}>
            {question}
          </Accordion.Control>
          <Accordion.Panel>{answer}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
