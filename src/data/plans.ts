/** Price plans for the SME Internet and IP-PABX pages, copied from the original site. */

export type Plan = {
  name: string;
  /** Monthly price in Taka; plans without one show only the features. */
  price?: string;
  /** The original puts a space between some prices and "/ month". */
  spacedUnit?: boolean;
  features: string[];
  cta: string;
};

const SME_FEATURES = [
  "Free Talk Time 200 Min",
  "High Availability",
  "FTTH Technology",
  "Selfcare Portal",
  "24/7 Customer Support",
];
const SME_TERMS = ["Payment: Bkash / Rocket", "OTC - 2000 Taka", "Condition Apply"];

// The original starts each SME list with an empty row.
export const smePlans: Plan[] = [
  {
    name: "SME Silver",
    price: "3675",
    features: ["", "50 Mbps Internet", ...SME_FEATURES, "Real IP - 1", ...SME_TERMS],
    cta: "Get Started",
  },
  {
    name: "SME Gold",
    price: "5250",
    features: ["", "75 Mbps Internet", ...SME_FEATURES, "Real IP - 1", ...SME_TERMS],
    cta: "Get Started",
  },
  {
    name: "SME Platinum",
    price: "7350",
    spacedUnit: true,
    features: ["", "100 Mbps Internet", ...SME_FEATURES, "Real IP - 2", ...SME_TERMS],
    cta: "Get Started",
  },
];

const PABX_CALLING = [
  "IVR / Digital Receptionist",
  "Call Transfer",
  "Call Forward",
  "Voicemail",
  "Inbound & Outbound Call Routing",
  "Unlimited Internal Calls",
];
const DEVICES = "Supported Device: PC/Laptop, Mobile & IP Telephone";
const CALL_RATE = "Call Rate: 0.40 Paisa per Min";

const professional = (channels: number): string[] => [
  "Number of Extension - Unlimited",
  `Number of Channel - ${channels}`,
  "Trunk - Multiple",
  "Number of DID - On demand",
  ...PABX_CALLING,
  "Ring Group/Queue",
  "Call Report",
  "Call Record",
  "Call Conference",
  "YouTube Integration",
  "CRM Integration",
  "Open AI",
  "Unlimited Audio & Video Meeting",
  DEVICES,
  "Free Talk time 2000 Min/Month",
  CALL_RATE,
  "Payment type: Yearly",
  "Condition Apply",
];

/** Two rows of three, as on the original page. */
export const pabxPlanRows: Plan[][] = [
  [
    {
      name: "Starter (SOHO)",
      price: "1499",
      spacedUnit: true,
      features: [
        "Number of Extension - 4",
        "Number of Channel - 2",
        "Trunk - Single",
        "Number of DID - 1",
        ...PABX_CALLING,
        "Ring Group",
        "Call Conference",
        "Unlimited Audio Meeting",
        DEVICES,
        "Free Talk time 300 Min/Month",
        CALL_RATE,
        "Condition Apply",
      ],
      cta: "Get Started",
    },
    {
      name: "Basic Plan (SME Focus)",
      price: "2499",
      spacedUnit: true,
      features: [
        "Number of Extension - 10",
        "Number of Channel - 4",
        "Trunk - Single",
        "Number of DID - 5",
        ...PABX_CALLING,
        "Ring Group",
        "Call Conference",
        "Unlimited Audio & Video Meeting",
        DEVICES,
        "Free Talk time 500 Min/Month",
        CALL_RATE,
        "Condition Apply",
      ],
      cta: "Get Started",
    },
    {
      name: "Pro Plan (Growing Enterprises)",
      price: "4499",
      spacedUnit: true,
      features: [
        "Number of Extension - Unlimited",
        "Number of Channel - 8",
        "Trunk - Multiple",
        "Number of DID - Up to 10",
        ...PABX_CALLING,
        "Ring Group/Queue",
        "Call Conference & Call Report",
        "Unlimited Audio & Video Meeting",
        DEVICES,
        "Free Talk time 1500 Min/Month",
        CALL_RATE,
        "Condition Apply",
      ],
      cta: "Get Started",
    },
  ],
  [
    { name: "Professional Plan (Silver)", features: professional(8), cta: "For Offer - Contact Us" },
    { name: "Professional Plan (Gold)", features: professional(16), cta: "For Offer - Contact Us" },
    { name: "Professional Plan (Platinum)", features: professional(32), cta: "For Offer - Contact Us" },
  ],
];
