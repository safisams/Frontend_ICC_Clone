import { Icon } from "@/components/ui/Icon";

type ServiceCardProps = { icon: string; title: string; text: string };

export function ServiceCard({ icon, title, text }: ServiceCardProps) {
  return (
    <div className="flex h-full min-h-[210px] w-full flex-col rounded-[18px] bg-white p-7 shadow-[0_12px_30px_rgba(0,0,0,0.05)] transition-all duration-250 ease-[ease] hover:-translate-y-1 hover:shadow-[0_20px_45px_rgba(0,0,0,0.08)]">
      <Icon name={icon} className="mb-3 text-[2.3rem] text-primary" />
      <h4 className="mb-[0.35rem] text-[1rem] font-semibold text-heading">{title}</h4>
      <p className="m-0 text-[0.9rem] leading-[1.55] text-body">{text}</p>
    </div>
  );
}
