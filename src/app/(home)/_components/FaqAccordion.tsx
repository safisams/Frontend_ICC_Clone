"use client";

import { Accordion } from "@mantine/core";
import { useState } from "react";
import type { Faq } from "@/data/home";

type FaqAccordionProps = { items: Faq[]; defaultOpen: string };

/** One FAQ column. Only one item per column can be open, like the original Bootstrap accordion. */
export function FaqAccordion({ items, defaultOpen }: FaqAccordionProps) {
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
        <Accordion.Item key={id} value={id}>
          <Accordion.Control chevron={<i className={`fa-solid ${openItem === id ? "fa-minus" : "fa-plus"}`} />}>
            {question}
          </Accordion.Control>
          <Accordion.Panel>{answer}</Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}
