"use client";

import { useClipboard } from "@mantine/hooks";
import clsx from "clsx";
import { Container } from "@/components/ui/Container";
import { contact } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

const rowClass = "my-1 flex items-center gap-2 text-[1rem] leading-[1.3] select-text";
const valueClass = "cursor-text border-b border-dashed border-transparent text-[#111] select-text";

/** "Contact us 24/7" card with a copy-to-clipboard hotline number. */
export function HotlineCard() {
  const clipboard = useClipboard({ timeout: 1100 });

  return (
    <section className="py-6">
      <Container className="mb-12 lg:mb-20">
        <div className="rounded-2xl border border-[#e9ecef] bg-white p-6 shadow-[0_0.125rem_0.25rem_rgba(0,0,0,0.075)]">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-[calc(1.3rem+0.6vw)] font-medium text-dark-text xl:text-[1.75rem]">Contact us 24/7</span>
          </div>

          <div className={rowClass} aria-label="ICC hotline number">
            <Icon name="flaticon-telephone-handle-silhouette" className="mr-2 text-primary" />
            <span className="font-semibold text-[#334]">Hotline:</span>
            <a className={clsx(valueClass, "hover:border-[#e9ecef] hover:text-primary")} href={`tel:${contact.phone}`}>
              {"09639\u00a0123\u00a0123"}
            </a>
            <button
              type="button"
              title="Copy"
              aria-label="Copy number"
              onClick={() => clipboard.copy(contact.phone)}
              className="ml-2 flex cursor-pointer text-[1rem] opacity-70 hover:opacity-100"
            >
              <i className="fa-regular fa-copy" />
            </button>
          </div>

          <div className={rowClass}>
            <Icon name="flaticon-email" className="mr-2 text-primary" />
            <span className="font-semibold text-[#334]">Email:</span>
            <span className={valueClass}>{contact.supportEmail}</span>
          </div>

          <p className="mb-0 text-body">
            For urgent issues, use the hotline. Branch numbers are for local service requests.
          </p>
        </div>

        <div
          role="status"
          aria-live="polite"
          className={clsx(
            "pointer-events-none fixed bottom-[22px] left-1/2 z-[1080] -translate-x-1/2 rounded-lg bg-[#0d6efd] px-[0.7rem] py-[0.4rem] font-semibold text-white shadow-[0_8px_20px_rgba(13,110,253,0.25)] transition-all duration-[180ms] ease-[ease]",
            clipboard.copied ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
          )}
        >
          Copied
        </div>
      </Container>
    </section>
  );
}
