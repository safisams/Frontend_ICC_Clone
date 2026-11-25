export type Partner = { name: string; href: string; logo: string };

export type PartnerGroup = { title: string; intro: string; partners: Partner[] };

const logo = (file: string) => `/assets/img/partners/${file}`;

export const partnerGroups: PartnerGroup[] = [
  {
    title: "Technology Partners",
    intro: "We collaborate with global technology leaders to deliver secure, scalable, and future-ready solutions.",
    partners: [
      { name: "Microsoft 365", href: "https://www.office.com/", logo: logo("microsoft-365.jpg") },
      { name: "Cisco", href: "https://www.cisco.com", logo: logo("cisco.jpg") },
      { name: "Huawei", href: "https://www.huawei.com", logo: logo("huawei.jpg") },
      { name: "Kaspersky", href: "https://www.kaspersky.com", logo: logo("kaspersky.png") },
    ],
  },
  {
    title: "Transmission Partners",
    intro: "Our transmission partners ensure reliable, high-capacity connectivity nationwide.",
    partners: [
      { name: "Bahon", href: "https://www.bahon.com/", logo: logo("bahon.png") },
      { name: "Fiber @Home", href: "https://fiberathome.net", logo: logo("fiber.png") },
      { name: "Summit Communications", href: "https://summitcommunications.net", logo: logo("summit.png") },
    ],
  },
  {
    title: "Telco Partners",
    intro: "Our telco partners strengthen connectivity through nationwide mobile and enterprise networks.",
    partners: [
      { name: "Axentec", href: "https://axentec.com.bd/", logo: logo("axentec.svg") },
      { name: "Banglalink", href: "https://www.banglalink.net", logo: logo("banglalink.png") },
    ],
  },
];
