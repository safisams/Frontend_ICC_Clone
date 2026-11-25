// Global site information shared by the header, footer and floating widgets.

export const WHATSAPP_NUMBER = "8801958021047";

export const whatsappLink = (message = "Hello I am interested in your service") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const contact = {
  phone: "09639123123",
  supportEmail: "support@icc-communication.com",
  iptspEmail: "iptspsupport@icc-communication.com",
  nocEmail: "noc@icc-communication.com",
  address: "12/D, Road: 6, Plot: I/15-18, Pallabi, Mirpur, Dhaka-1216.",
  etin: "259574727994",
};

export type SocialLink = { label: string; href: string; icon: string };

export const socialLinks: SocialLink[] = [
  { label: "facebook", href: "https://www.facebook.com/iccbroadband/", icon: "fab fa-facebook-f" },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/company/icc-communication-ltd/?originalSubdomain=bd",
    icon: "fab fa-linkedin-in",
  },
  { label: "youtube", href: "https://www.youtube.com/c/icccommunicationltd", icon: "fa-brands fa-youtube" },
];
