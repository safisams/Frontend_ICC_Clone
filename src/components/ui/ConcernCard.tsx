type ConcernCardProps = { name: string; href: string; logo: string };

/** Logo tile that lifts and regains colour on hover. */
export function ConcernCard({ name, href, logo }: ConcernCardProps) {
  return (
    <div className="group flex h-[140px] items-center justify-center rounded-[14px] bg-white p-[25px] shadow-[0_10px_25px_rgba(0,0,0,0.06)] transition-all duration-300 ease-[ease] hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] max-sm:h-[120px] max-sm:p-5">
      <a href={href} target="_blank">
        <img
          src={logo}
          alt={name}
          className="max-h-20 max-w-full object-contain grayscale transition-all duration-300 ease-[ease] group-hover:grayscale-0 max-sm:max-h-[65px]"
        />
      </a>
    </div>
  );
}
