import clsx from "clsx";
import type { NavLink } from "@/data/navigation";

const linkTarget = (link: NavLink) => (link.external ? { target: "_blank" } : {});

/** Horizontal menu shown from 1200px up. Dropdowns open on hover. */
export function DesktopNav({ links, activeHref }: { links: NavLink[]; activeHref?: string }) {
  return (
    <div className="hidden grow xl:flex">
      <ul className="ml-auto flex flex-row flex-wrap">
        {links.map((link) => (
          <li key={link.label} className="group relative flex">
            <a
              href={link.href}
              {...linkTarget(link)}
              className={clsx(
                "relative z-[1] inline-flex px-[14px] max-[1310px]:px-[8px] py-[30px] text-[14px] leading-none font-medium uppercase group-hover:text-primary",
                link.href === activeHref ? "text-primary" : "text-heading",
              )}
            >
              {link.label}
              {link.children && (
                <>
                  <span className="ml-[5px] flex text-[14px] group-hover:hidden">
                    <i className="fa-solid fa-plus" />
                  </span>
                  <span className="ml-[5px] hidden text-[14px] group-hover:flex">
                    <i className="fa-solid fa-minus" />
                  </span>
                </>
              )}
            </a>

            {link.children && (
              <ul className="invisible absolute top-full right-0 left-0 z-[9] m-0 block min-w-[245px] origin-top-left scale-y-0 border border-[#f5f5f5] bg-white py-[18px] opacity-0 shadow-[0_30px_70px_0_rgba(137,139,142,0.15)] transition-all duration-300 ease-[ease-in-out] group-hover:visible group-hover:scale-y-100 group-hover:opacity-100">
                {link.children.map((child) => {
                  // Options without an href are shown as plain text (e.g. Customer Care)
                  const ChildTag = child.href ? "a" : "span";
                  return (
                    <li key={child.label} className="block text-left">
                      <ChildTag
                        {...(child.href && { href: child.href, ...linkTarget(child) })}
                        className="relative z-[1] block pr-[15px] pl-[30px] text-[14px] leading-[2.6] font-medium text-heading uppercase transition-all duration-300 ease-[ease-in-out] before:absolute before:top-[13px] before:left-[30px] before:size-3 before:rounded-full before:border-[3px] before:border-primary before:opacity-0 before:transition-all before:duration-300 before:ease-[ease-in-out] hover:pl-[50px] hover:text-heading hover:before:opacity-100"
                      >
                        {child.label}
                      </ChildTag>
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
