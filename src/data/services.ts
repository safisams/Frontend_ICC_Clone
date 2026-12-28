/** Content of the /services page ("Our Services"), copied verbatim from the original site. */

export type ServiceItem = {
  /** Bold lead-in, e.g. "Nationwide Coverage:" */
  term?: string;
  text?: string;
  /** Inline links listed after `text`, separated by commas (all go to the registration page). */
  links?: string[];
  /** Text after the links. */
  after?: string;
  /** Nested bullet list. */
  items?: ServiceItem[];
  /** Extra space above this item (the original adds it to one nested item only). */
  spaceAbove?: boolean;
};

export type ServiceSection = { title: string; items: ServiceItem[] };

export type ServiceTab = {
  label: string;
  intro?: string;
  sections: ServiceSection[];
  /** Four highlights shown in a one-row bordered table. */
  highlights?: string[];
  note?: string;
};

export type ServiceCategory = { label: string; tabs: ServiceTab[] };

/** The tab's #hash on /services, e.g. "solution-public-sector". */
export const serviceTabId = (category: ServiceCategory, tab: ServiceTab) =>
  `${category.label} ${tab.label}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const REGISTER_URL = "/register";

// The original page ships this editor's note as visible text.
const DETAILS_NOTE = "etc. (The existing details format in the website on click is ok)";

export const serviceCategories: ServiceCategory[] = [
  {
    label: "Internet",
    tabs: [
      {
        label: "Home",
        intro:
          "ICC Communication Limited offers a range of broadband packages tailored to meet diverse household needs, combining high-quality bandwidth, unlimited data, and competitive pricing. We provide home packages through our branch offices in major cities across Bangladesh.",
        sections: [
          {
            title: "Key Features:",
            items: [
              { term: "Nationwide Coverage:", text: "Reliable service in urban and semi-urban areas." },
              { term: "Hybrid Technology:", text: "Fiber, wireless, and satellite integration for consistent speeds." },
              { term: "99.9% Uptime:", text: "Redundant infrastructure and 24/7 network monitoring." },
              { term: "No Hidden Costs:", text: "Transparent pricing with unlimited data." },
              { term: "24/7 Support:", text: "Instant technical assistance via phone, email, or chat." },
            ],
          },
        ],
        highlights: ["Free Installation*", "Bundled Services", "Flexible Contracts", "Advanced Security"],
        note: "*Condition apply.",
      },
      {
        label: "Corporate",
        intro:
          "ICC Communication empowers businesses with robust and scalable corporate broadband solutions. Our advanced network infrastructure, built on cutting-edge fiber, wireless, and satellite technologies, ensures seamless connectivity, enabling your organization to operate at peak performance. We stand apart from competitors:",
        sections: [
          {
            title: "Key Features:",
            items: [
              { term: "Bundle Package:", text: "Broadband Internet and IPTSP (Phone)" },
              {
                term: "Nationwide Network Coverage:",
                text: "Enjoy consistent, reliable connectivity across Bangladesh.",
              },
              {
                term: "99.9% Uptime Guarantee:",
                text: "Our redundant infrastructure and 24/7 Network Operations Center minimize downtime.",
              },
              {
                term: "Advanced Technology:",
                text: "Leverage state-of-the-art fiber optics and wireless solutions to support your critical business needs.",
              },
              {
                term: "Dedicated Corporate Support:",
                text: "Our team is always on standby, providing personalized assistance and ensuring smooth operations.",
              },
              { term: "OTC:", text: "One-time cost" },
            ],
          },
        ],
        highlights: ["Highly Competitive Price", "Redundancy", "High - Future-proof solutions", "Multi-Layered Security"],
      },
      {
        label: "Small & Medium Enterprise (SME)",
        intro:
          "ICC Communication delivers tailor-made SME broadband solutions designed to fuel your business growth. Our advanced network, built on state-of-the-art fiber and wireless technologies, ensures reliable, high-speed connectivity to keep your operations running smoothly and efficiently. ICC stands out with:",
        sections: [
          {
            title: "Key Features:",
            items: [
              {
                term: "Industry-Specific Solutions:",
                text: "Custom setups for retail, healthcare, and education sectors.",
              },
              { term: "SME-Tailored Bundles:", text: "Flexible plans for startups and growing businesses" },
              {
                term: "Nationwide Coverage:",
                text: "Seamless connectivity across Bangladesh, ensuring no business is left behind.",
              },
              {
                term: "High-Speed Performance:",
                text: "Optimized for critical business applications with cutting-edge technology.",
              },
              {
                term: "99.9% Uptime Guarantee:",
                text: "A redundant network infrastructure and a 24/7 Network Operations Center ensure uninterrupted service.",
              },
              {
                term: "Dedicated SME Support:",
                text: "Personalized, round-the-clock customer assistance to address your unique business needs.",
              },
              {
                term: "Competitive Pricing:",
                text: "Cost-effective packages that deliver superior performance without compromising quality.",
              },
            ],
          },
        ],
        highlights: ["Industry-Specific Solutions", "Cost-Effective Plans", "Quick Deployment", "Cybersecurity"],
      },
      {
        label: "Internet Dedicated",
        intro:
          "ICC Communication delivers enterprise-grade dedicated internet connectivity engineered for high-demand environments. Our solutions leverage advanced fiber, and wireless technologies to ensure consistent, uninterrupted performance across Bangladesh. ICC stands apart with:",
        sections: [
          {
            title: "Key Features:",
            items: [
              {
                term: "Robust Infrastructure:",
                text: "Our state-of-the-art network and redundant systems guarantee seamless, high-performance connectivity.",
              },
              {
                term: "99.9% Uptime Guarantee:",
                text: "A 24/7 Network Operations Center ensures real-time monitoring and swift resolution of any issues.",
              },
              {
                term: "Nationwide Coverage:",
                text: "Reliable, dedicated service no matter where your business is located.",
              },
              {
                term: "Competitive Pricing:",
                text: "Cost-effective packages that deliver superior performance and value.",
              },
            ],
          },
        ],
        highlights: ["Custom SLAs", "Dedicated Support", "Redundant Fiber Backbone", "Advanced Security"],
      },
      {
        label: "Business Broadband",
        intro:
          "ICC Communication delivers high-speed, enterprise-grade broadband solutions engineered with advanced fiber, wireless, and satellite technologies. Designed for modern businesses, our services ensure seamless connectivity, scalability, and security to power your operations across Bangladesh. ICC stands out with:",
        sections: [
          {
            title: "Key Features:",
            items: [
              {
                term: "99.9% Uptime Guarantee:",
                text: "Enjoy uninterrupted business operations with our state-of-the-art, redundant network infrastructure and 24/7 Network Operations Center.",
              },
              {
                term: "Nationwide Coverage:",
                text: "Connect your business seamlessly across all regions of Bangladesh.",
              },
              {
                term: "Dedicated Corporate Support:",
                text: "Benefit from personalized, round-the-clock assistance tailored for enterprise-level requirements.",
              },
              {
                term: "Competitive Pricing:",
                text: "Access premium connectivity solutions at cost-effective rates without compromising on quality.",
              },
              {
                term: "Scalable Solutions:",
                text: "Our broadband services are designed to grow with your business, providing the flexibility you need to expand.",
              },
            ],
          },
        ],
        highlights: ["Custom SLAs", "Dedicated Support", "Cost-Effective Excellence", "Advanced Security"],
      },
    ],
  },
  {
    label: "Solution",
    tabs: [
      {
        label: "Business Service",
        intro:
          "ICC Communication delivers end-to-end ICT solutions designed to integrate seamlessly into your business environment. Beyond connectivity, we provide strategic network design, deployment, and 24/7 support tailored to your unique operational needs.",
        sections: [
          {
            title: "Specialized Services:",
            items: [
              {
                text: "Our Business Services include",
                links: [
                  "Server or H/W Colocation",
                  "Local Hosting",
                  "Firewall",
                  "SSL Certifications",
                  "Broadband & Custom Internet Service",
                  "Data Connectivity",
                ],
                after: DETAILS_NOTE,
              },
            ],
          },
          {
            title: "Key Features:",
            items: [
              {
                term: "Custom-Tailored Solutions:",
                text: "ICT strategies aligned with your business goals, from SMEs to enterprises.",
              },
              {
                term: "Expert Integration & Deployment:",
                text: "Advanced technology implementation with minimal downtime.",
              },
              {
                term: "24/7 Dedicated Support:",
                text: "Round-the-clock technical assistance for uninterrupted operations.",
              },
              { term: "Scalability & Future-Proofing:", text: "Solutions that evolve with your business growth." },
              {
                term: "Competitive Pricing:",
                text: "Premium services at cost-effective rates, with no hidden fees.",
              },
            ],
          },
        ],
        highlights: ["Cloud Integration", "Industry-Specific Compliance", "Bundled Discounts", "IoT Readiness"],
      },
      {
        label: "Business Solution",
        intro:
          "ICC Communication delivers end-to-end business solutions that transcend basic connectivity, empowering enterprises with tailored ICT strategies for reliability, scalability, and future-ready growth. ICC stands out with others:",
        sections: [
          {
            title: "Specialized Solutions:",
            items: [
              {
                text: "Our Business Solutions include",
                links: [
                  "Lan Managed",
                  "WAN Managed",
                  "IP Telephony Service",
                  "Video Communications",
                  "Bulk SMS and Email",
                  "Domain Hosting",
                ],
                after: DETAILS_NOTE,
              },
            ],
          },
          {
            title: "Key Features:",
            items: [
              {
                term: "Customized ICT Solutions:",
                text: "Tailored services that align with your unique business needs.",
              },
              {
                term: "Unmatched Network Reliability:",
                text: "99.9% uptime backed by redundant, state-of-the-art network infrastructure.",
              },
              { term: "Nationwide Coverage:", text: "Seamless, high-speed connectivity across Bangladesh." },
              {
                term: "24/7 Expert Support:",
                text: "Dedicated, round-the-clock technical assistance ensuring uninterrupted operations.",
              },
              {
                term: "Competitive Pricing:",
                text: "Premium performance at cost-effective rates, with no hidden fees.",
              },
            ],
          },
        ],
        highlights: ["SME-Focused Bundles", "Industry-Specific SLAs", "Cybersecurity Add-Ons", "IoT Readiness"],
      },
      {
        label: "Enterprise",
        intro:
          "ICC Communication offers a comprehensive suite of enterprise services designed to meet the dynamic needs of modern businesses. Leveraging advanced technologies, we provide seamless connectivity and enhanced operational efficiency. Our unwavering focus on customization, innovation, and exceptional service sets ICC Communication apart from the competition.",
        sections: [
          {
            title: "Specialized Services:",
            items: [
              {
                term: "Manage Network Services:",
                text: "We design, build, and maintain tailored network architectures to suit your specific business requirements.",
              },
              {
                term: "Comprehensive Service Portfolio:",
                text: "Beyond internet connectivity, our offerings include IP telephony services with attractive rates, network solutions, and access to an extensive FTP server hosting a vast array of digital content.",
              },
              {
                term: "Network Security Solutions:",
                text: "Advanced cybersecurity measures such as firewalls, intrusion detection systems, and VPN services to safeguard enterprise data and operations.",
              },
              {
                term: "Dedicated Customer Support:",
                text: "Our commitment to excellence is reflected in our 24/7 customer support, ensuring that your business experiences minimal downtime and prompt assistance whenever needed.",
              },
            ],
          },
        ],
        highlights: ["Innovative Solutions", "Industry-Specific SLAs", "Value-Driven Packages", "Proactive Maintenance"],
      },
      {
        label: "Public Sector",
        intro:
          "Broadband internet providers in Bangladesh have developed specialized services to empower public sector organizations—such as government bodies, educational institutions, and public service agencies—with reliable and secure ICT solutions. These tailored services ensure that public sector entities can deliver efficient, connected, and modern services to citizens. Key offerings include:",
        sections: [
          {
            title: "Specialized Services:",
            items: [
              {
                term: "Tailored Network Architectures:",
                text: "Providers design, build, and maintain network infrastructures specifically for the public sector. These architectures ensure secure, scalable, and high-performance connectivity to meet the diverse needs of government organizations, agencies, and educational institutions, ensuring secure and efficient communication channels.",
              },
              {
                term: "IP Telephony Services:",
                text: "Our IP telephony solutions offer attractive minute rates and additional savings, providing flexibility and scalability essential for large-scale public operations.",
              },
              {
                term: "Enhanced Cybersecurity and Data Protection:",
                text: "Advanced security measures—including firewalls, VPNs, and intrusion detection systems—are integrated into public sector services to safeguard sensitive data and ensure regulatory compliance.",
              },
              {
                term: "Extensive FTP Server Access:",
                text: "We provide access to a vast repository of digital content, including movies, TV series, software, and games, supporting educational and informational initiatives within the public sector.",
              },
            ],
          },
        ],
        highlights: ["Innovative Solutions", "Proactive 24/7 Support", "Competitive Features", "Value-Added Services"],
      },
    ],
  },
  {
    label: "IPTSP / TVAS",
    tabs: [
      {
        label: "Home",
        intro:
          "ICC Communication offers a diverse range of Internet Protocol Telephony Service Provider (IPTSP) and Telecommunication Value-Added Services (TVAS) solutions, tailored to meet the unique requirements of various customer segments. Drawing inspiration from leading broadband providers in Bangladesh—our offerings incorporate industry best practices in reliability, innovation, and customer support.",
        sections: [
          {
            title: "Specialized Services:",
            items: [
              {
                term: "IP Telephony:",
                text: "Affordable voice communication services over the internet, enabling crystal-clear calls and additional features like voicemail and call forwarding.",
              },
              {
                term: "Value-Added Services:",
                text: "Access to entertainment options such as IPTV, online gaming platforms, and digital content libraries.",
              },
            ],
          },
        ],
      },
      {
        label: "Corporate",
        sections: [
          {
            title: "Specialized Services:",
            items: [
              {
                term: "Unified Communications:",
                text: "Integrated voice, video, and messaging services to enhance collaboration and productivity.",
              },
              {
                term: "Advanced Call Management:",
                text: "Features like auto-attendant, call routing, and conferencing to streamline business communications.",
              },
            ],
          },
        ],
      },
      {
        label: "Small & Medium Enterprise (SME)",
        sections: [
          {
            title: "Specialized Services:",
            items: [
              {
                term: "Scalable Telephony Solutions:",
                text: "Cost-effective IP telephony services that grow with your business needs.",
              },
              {
                term: "Business TVAS:",
                text: "Services such as virtual fax, call recording, and CRM integration to support business operations.",
              },
            ],
          },
        ],
      },
      {
        label: "Group of Industry",
        sections: [
          {
            title: "Specialized Services:",
            items: [
              {
                term: "Inter-Branch Connectivity:",
                text: "Secure and reliable communication channels between multiple locations.",
              },
              {
                term: "Customized Solutions:",
                text: "Tailored IPTSP and TVAS packages to meet industry-specific requirements.",
              },
            ],
          },
        ],
      },
      {
        label: "Distributor & Reseller",
        sections: [
          {
            title: "Specialized Services:",
            items: [
              {
                term: "White-Label Services:",
                text: "Opportunities to rebrand and offer our IPTSP and TVAS solutions under your own brand.",
              },
              {
                term: "Training and Support:",
                text: "Comprehensive training programs and ongoing support to ensure your success in delivering these services.",
              },
            ],
          },
        ],
        highlights: ["Innovative Solutions", "Proactive 24/7 Support", "Competitive Features", "Value-Added Services"],
      },
    ],
  },
  {
    label: "Key Insights",
    tabs: [
      {
        label: "Key Benefits",
        sections: [
          {
            title: "Key Benefits:",
            items: [
              {
                term: "Reliable High-Speed Connectivity:",
                text: "ICC delivers cutting-edge high-speed internet via a nationwide MPLS network, ensuring unmatched reliability and performance for businesses and home users. Its enterprise-grade infrastructure—with extensive coverage, redundant fiber pathways, and prioritized traffic—minimizes downtime and latency for real-time applications. For corporate clients, secure, scalable solutions integrate seamlessly with cloud services under strict SLAs, while home users enjoy ultra-fast, stable connectivity. Proactive 24/7 network management and dedicated support guarantee a consistently superior user experience.",
              },
              {
                term: "Simplified Service Provisioning:",
                text: "Streamlined ordering, provisioning, and support processes to remove complexities associated with service activation and management.",
              },
              {
                term: "Comprehensive Service Portfolio:",
                text: "Offers broadband internet, IP telephony, VPN, web hosting, and more—providing a one-stop solution for diverse IT communication needs.",
              },
              {
                term: "Nationwide Coverage:",
                text: "Extensive network coverage spans major urban centers and strategic regions, ensuring quality connectivity beyond Dhaka to key districts.",
              },
              {
                term: "Enhanced Security & Redundancy:",
                text: "Advanced technology and backup systems, including an in-house IIG for upstream redundancy, mitigate data security risks and network interruptions.",
              },
              {
                term: "Competitive Pricing & Value-Added Services:",
                text: "Affordable packages with benefits like free IP telephony talk time, tailored for SMEs and large enterprises.",
              },
              {
                term: "Robust Distribution Network:",
                items: [
                  {
                    term: "Direct Sales:",
                    spaceAbove: true,
                    items: [
                      { text: "In-house team targeting corporate and home customers." },
                      { text: "Sales through the local Branch Office." },
                    ],
                  },
                  {
                    term: "Indirect Channels:",
                    items: [
                      { text: "Distributors & Resellers: Authorized partners expand service availability." },
                      {
                        text: "Joint Ventures (JV): Collaborations in localized markets (e.g., Upazilla/Union areas) deepen market penetration.",
                      },
                      { text: "Sales Agents: Dedicated agents drive localized sales in targeted regions." },
                      {
                        text: "Digital & Social Marketing: Online platforms boost brand awareness and customer engagement.",
                      },
                    ],
                  },
                ],
              },
              {
                term: "Proven Industry Reputation:",
                text: "Over a decade of market presence (since 2012) reinforces ICC’s reliability and trustworthiness.",
              },
            ],
          },
        ],
      },
      {
        label: "Key Features",
        sections: [
          {
            title: "Key Features:",
            items: [
              {
                term: "Advanced MPLS Infrastructure:",
                text: "State-of-the-art MPLS backbone with high-end equipment (Cisco/Juniper) ensures minimal latency, scalability, and superior performance.",
              },
              {
                term: "Compliance & Certifications:",
                items: [
                  { text: "Licensed by BTRC as a Nationwide ISP, IPTSP, and VSP provider." },
                  { text: "ISO 9001:2008 certified for quality management and security standards." },
                ],
              },
              {
                term: "24/7 Network Operations Center (NOC):",
                text: "Round-the-clock monitoring and rapid issue resolution.",
              },
              {
                term: "User-Friendly Self-Service Portals:",
                text: "Simplify account management, usage tracking, and payments.",
              },
              {
                term: "Integrated IT Solutions:",
                text: "IP telephony, VPN, web hosting, and value-added services (VAS) for diverse needs.",
              },
            ],
          },
        ],
      },
      {
        label: "Addressing Customer",
        sections: [
          {
            title: "Key Features:",
            items: [
              { term: "Slow/Unstable Internet:", text: "High-speed MPLS network minimizes downtime and latency." },
              {
                term: "Complex Setup & Billing:",
                text: "Streamlined processes and self-service portals save time and reduce frustration.",
              },
              {
                term: "Security Concerns:",
                text: "Advanced safeguards, certifications, and 24/7 NOC support ensure data protection.",
              },
              {
                term: "Limited Remote Reach:",
                text: "Multi-channel distribution (agents, JVs, digital campaigns) ensures accessibility in underserved areas like Upazilla/Union regions.",
              },
            ],
          },
        ],
      },
      {
        label: "Certifications & Affiliations",
        sections: [
          {
            title: "Key Features:",
            items: [
              { term: "Licenses:", text: "BTRC (ISP, IPTSP, TVAS)." },
              { term: "Certifications:", text: "ISO 9001:2008." },
              { term: "Industry Memberships:", text: "ISPAB, APNIC, BDIX." },
            ],
          },
        ],
      },
      {
        label: "Competitive Edge",
        sections: [
          {
            title: "Key Features:",
            items: [
              {
                term: "Cutting-Edge Technology:",
                text: "MPLS infrastructure and partnerships with global tech leaders (Cisco/Juniper).",
              },
              { term: "Customer-centric Approach:", text: "Focus on affordability, security, and ease of use." },
              {
                term: "Strategic Distribution:",
                text: "Direct and indirect channels ensure nationwide reach, even in remote markets.",
              },
            ],
          },
        ],
      },
    ],
  },
];
