// Content for every section of the home page.

export const heroServices = [
  { icon: "fa-solid fa-wifi", label: "Broadband Internet" },
  { icon: "fa-solid fa-phone-volume", label: "IP Telephony" },
  { icon: "fa-solid fa-cloud", label: "Cloud Services" },
  { icon: "fa-solid fa-comment-sms", label: "Bulk SMS" },
  { icon: "fa-solid fa-shield-halved", label: "Cyber Security" },
  { icon: "fa-solid fa-video", label: "Video Monitoring" },
  { icon: "fa-solid fa-camera", label: "Surveillance" },
  { icon: "fa-solid fa-house-signal", label: "Home Automation" },
];

export const heroPoints = [
  "Business-grade broadband and connectivity",
  "Reliable IP telephony and cloud services",
  "Security, SMS and smart monitoring solutions",
  "Fast support for business and home users",
];

export const heroStats = [
  { value: "24/7", label: "Support team" },
  { value: "End-to-End", label: "Digital solutions" },
];

export type HomePackage = { name: string; speed: string; price: number; featured?: boolean };

export const homePackages: HomePackage[] = [
  { name: "Lily", speed: "20 Mbps", price: 525 },
  { name: "Beli", speed: "30 Mbps", price: 630 },
  { name: "Jui", speed: "40 Mbps", price: 735 },
  { name: "Joba", speed: "50 Mbps", price: 840 },
  { name: "Shiuli", speed: "100 Mbps", price: 1050, featured: true },
  { name: "Shapla", speed: "125 Mbps", price: 1260 },
  { name: "Togor", speed: "150 Mbps", price: 1575 },
  { name: "Kodom", speed: "200 Mbps", price: 2100 },
  { name: "Padma", speed: "250 Mbps", price: 2625 },
  { name: "Golap", speed: "300 Mbps", price: 3150 },
];

export const packageFeatures = ["Home internet package", "Smooth everyday connectivity"];

export type Brand = {
  name: string;
  href: string;
  logo: string;
  icon: string;
  description: string;
  // Full Tailwind class names (Tailwind only generates classes it can see written out in the source).
  /** Overlay tint shown on card hover. */
  overlayClassName: string;
  /** Colour of the circle that sweeps up inside the button on hover. */
  buttonSweepClassName: string;
};

export const brands: Brand[] = [
  {
    name: "ICC Fios",
    href: "https://iccfios.net/",
    logo: "/assets/img/icc-fios.png",
    icon: "flaticon-wifi-router",
    description: "High-speed fiber broadband for homes and businesses",
    overlayClassName: "group-hover:bg-[rgba(34,101,158,0.75)]",
    buttonSweepClassName: "hover:before:bg-[rgba(206,56,91,0.9)]",
  },
  {
    name: "Ghuri Internet",
    href: "https://ghuriinternet.com",
    logo: "/assets/img/ghuri.png",
    icon: "fa-solid fa-house-signal",
    description: "Affordable community & residential internet services",
    overlayClassName: "group-hover:bg-[rgba(236,56,38,0.75)]",
    buttonSweepClassName: "hover:before:bg-[rgba(247,230,35,0.9)]",
  },
  {
    name: "Orchid Internet",
    href: "http://orchidinternet.com",
    logo: "/assets/img/orchid.png",
    icon: "flaticon-satellite-dish",
    description: "Regional ISP solutions with local support teams",
    overlayClassName: "group-hover:bg-[rgba(146,39,143,0.75)]",
    buttonSweepClassName: "hover:before:bg-[rgba(58,48,146,0.9)]",
  },
  {
    name: "ICC Talk",
    href: "/reg-iptsp",
    logo: "/assets/img/icc-talk.png",
    icon: "flaticon-smartphone-call",
    description: "IP telephony & licensed voice communication services",
    overlayClassName: "group-hover:bg-[rgba(21,141,69,0.75)]",
    buttonSweepClassName: "hover:before:bg-[rgba(177,31,37,0.9)]",
  },
];

export const aboutStats = [
  { value: "2010", label: "Established" },
  { value: "99.9%", label: "Network Uptime" },
  { value: "25", label: "Countrywide Branches" },
  { value: "24/7", label: "NOC & Support" },
];

export const aboutTrust = [
  ["BTRC Licensed Nationwide ISP", "Secure MPLS & Enterprise Networks"],
  ["Fully Automated Billing & CRM", "Dedicated Corporate & NOC Teams"],
];

export const aboutPillars = [
  {
    title: "Our Mission",
    text: "To deliver reliable, secure, and cost-effective ICT solutions nationwide through advanced technology and customer-focused service excellence.",
  },
  {
    title: "Our Vision",
    text: "To empower Bangladesh’s digital future by enabling seamless connectivity, innovation, and inclusive access to information.",
  },
];

export const services = [
  {
    icon: "flaticon-wifi-router-1",
    title: "LAN Managed Solutions",
    text: "Designed wired and wireless LAN environments for enterprise and corporate operations.",
  },
  {
    icon: "flaticon-satellite-dish",
    title: "WAN Managed Solutions",
    text: "Nationwide WAN connectivity with redundancy and continuous operational support.",
  },
  {
    icon: "flaticon-smartphone-call",
    title: "IP Telephony Solutions",
    text: "Licensed IP telephony infrastructure for secure local and international communication.",
  },
  {
    icon: "flaticon-megaphone",
    title: "Bulk SMS & Email Platforms",
    text: "Enterprise messaging platforms supporting high-volume business communication.",
  },
  {
    icon: "flaticon-play-button",
    title: "Video Communication",
    text: "Licensed video conferencing and collaboration platforms for business use.",
  },
  {
    icon: "flaticon-device",
    title: "Domain & Web Solutions",
    text: "Domain registration, hosting, and web solutions supporting digital presence.",
  },
  {
    icon: "flaticon-sync",
    title: "Server & Colocation",
    text: "Secure server and hardware colocation services at certified data centers.",
  },
  {
    icon: "flaticon-repair-kit",
    title: "Local Hosting",
    text: "Locally hosted services designed for reliability and regulatory alignment.",
  },
  {
    icon: "fa-solid fa-shield-halved",
    title: "Firewall Services",
    text: "Enterprise firewall deployment and managed security infrastructure.",
  },
  {
    icon: "fa-solid fa-lock",
    title: "SSL Certification",
    text: "SSL certificate provisioning with installation and lifecycle support.",
  },
  {
    icon: "flaticon-wifi-router",
    title: "Broadband & Custom Internet",
    text: "Customized broadband and internet services for diverse business needs.",
  },
  {
    icon: "flaticon-internet-banking",
    title: "Data Connectivity",
    text: "Secure VPN and data connectivity services for corporate environments.",
  },
];

export type Faq = { id: string; question: string; answer: string };

// Answers are kept verbatim from the original site (including its literal markdown asterisks).
export const faqColumns: { defaultOpen: string; items: Faq[] }[] = [
  {
    defaultOpen: "faq1",
    items: [
      {
        id: "faq1",
        question: "What services does ICC Communication offer?",
        answer:
          "ICC Communication provides broadband internet, corporate solutions, VPN services, IP Telephony, web hosting, server colocation, video conferencing licenses, and enterprise networking solutions.",
      },
      {
        id: "faq2",
        question: "Where is ICC Communication’s internet service available?",
        answer:
          "Our broadband services cover all **64 districts in Bangladesh**, with dedicated fiber optic and radio connectivity. We have **55 local offices** for last-mile support.",
      },
      {
        id: "faq3",
        question: "How can I check my internet speed?",
        answer:
          "You can check your internet speed using **[Speedtest by Ookla](https://www.speedtest.net/)** or similar services.",
      },
      {
        id: "faq4",
        question: "Do you provide Real IP?",
        answer:
          "Yes, ICC Communication offers **Dynamic Real IP** to customers by default. **Static Real IP** is available upon request for business and enterprise users.",
      },
      {
        id: "faq5",
        question: "How do I pay my ICC Communication internet bill?",
        answer:
          "Payments can be made via **bKash, Rocket, Nagad, bank transfers, and online payment gateways**. Bank transactions take up to **2 working hours**, while mobile financial services (MFS) update within **10 minutes**.",
      },
      {
        id: "faq6",
        question: "Does ICC Communication have an FTP server?",
        answer:
          "Yes, ICC Communication maintains an **FTP server** offering movies, TV series, software, and more. Contact support for access details.",
      },
      {
        id: "faq7",
        question: "What video conferencing solutions do you offer?",
        answer:
          "We provide **licensed video conferencing solutions** for **Zoom, Google Meet, and Microsoft Teams**.",
      },
    ],
  },
  {
    defaultOpen: "faq8",
    items: [
      {
        id: "faq8",
        question: "Do you offer business internet solutions?",
        answer:
          "Yes, we provide corporate internet, VPN services, IP Telephony, dedicated bandwidth, and colocation services tailored for businesses.",
      },
      {
        id: "faq9",
        question: "Do you provide SSL Certificates?",
        answer:
          "Yes, we offer Digicert SSL certificates – including OV, DV, and EV SSL – along with full installation support.",
      },
      {
        id: "faq10",
        question: "How can I get a new connection?",
        answer:
          "You can apply for a new connection via our Registration Page or visit any of our local offices for assistance.",
      },
      {
        id: "faq11",
        question: "How do I contact customer support?",
        answer:
          "You can reach us 24/7 at support@icc-communication.com or call us at 09639123000 / 09639123123.",
      },
      {
        id: "faq12",
        question: "What is your support availability?",
        answer:
          "Our dedicated support team is available 24/7 to assist with any queries or issues you may encounter.",
      },
      {
        id: "faq13",
        question: "Do you offer bulk SMS and email services?",
        answer:
          "Yes, we provide a proprietary software solution for efficient bulk SMS and email services, ensuring reliable communication for businesses.",
      },
      {
        id: "faq14",
        question: "What measures ensure the security of your network?",
        answer:
          "We employ state-of-the-art fiber optic and radio connectivity, advanced VPN solutions, and strict security protocols to ensure a secure and reliable network.",
      },
    ],
  },
];

export const concerns = [
  { name: "Peerex", href: "http://peerexnetworks.com/", logo: "/assets/img/peerex.png" },
  { name: "ICC Teleservices", href: "https://www.iccteleservices.com/", logo: "/assets/img/icc-teleservices.png" },
  { name: "Digibangla", href: "https://digibanglatech.news/", logo: "/assets/img/digibangla.png" },
  { name: "sarabangla.net", href: "https://sarabangla.net/", logo: "/assets/img/sarabangla.png" },
  { name: "Quamrul Islam Siddique", href: "https://qist.charity/", logo: "/assets/img/qist.png" },
];
