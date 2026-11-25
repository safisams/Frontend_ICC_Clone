import { ConcernCard } from "./ConcernCard";

export type LogoItem = { name: string; href: string; logo: string };

/** Centred grid of logo tiles: 2 per row on phones, then 3, 4 and 6 (home "Our Concerns", Partners). */
export function LogoGrid({ items }: { items: LogoItem[] }) {
  return (
    <div className="flex flex-wrap justify-center gap-x-[30px] gap-y-6">
      {items.map((item) => (
        <div
          key={item.name}
          className="w-[calc((100%-30px)/2)] md:w-[calc((100%-60px)/3)] lg:w-[calc((100%-90px)/4)] 2xl:w-[calc((100%-150px)/6)]"
        >
          <ConcernCard {...item} />
        </div>
      ))}
    </div>
  );
}
