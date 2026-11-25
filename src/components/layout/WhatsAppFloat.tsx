import { whatsappLink } from "@/data/site";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-5 bottom-5 z-[9999] flex size-[58px] items-center justify-center rounded-full bg-[#25d366] text-[28px] text-white shadow-[0_8px_20px_rgba(0,0,0,0.25)] transition-all duration-250 ease-[ease] hover:-translate-y-[3px] hover:text-white hover:shadow-[0_12px_25px_rgba(0,0,0,0.3)] active:scale-95"
    >
      <i className="fa-brands fa-whatsapp" />
    </a>
  );
}
