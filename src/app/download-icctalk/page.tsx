import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { EmbedFrame } from "@/components/ui/EmbedFrame";
import { pageMetadata } from "@/lib/metadata";

// The original reuses the IPTSP registration page's Twitter text.
export const metadata = pageMetadata({
  path: "/download-icctalk",
  title: "Download ICC Talk App | Secure VoIP & Messaging",
  description:
    "Download the official ICC Talk Android app. Enjoy fast, secure VoIP calling, instant messaging, group chats, and encrypted communication with ICC Communication Ltd.",
  keywords:
    "ICC Talk app download, ICC Talk APK, VoIP app Bangladesh, secure messaging app, ICC Communication app, Android VoIP, internet calling app",
  robots: "index, follow",
  openGraph: {
    title: "Download ICC Talk App | Fast, Secure Communication",
    description:
      "Get the latest ICC Talk APK for Android. Make secure voice and video calls, send instant messages, and enjoy reliable communication powered by ICC Communication Ltd.",
  },
  twitter: {
    title: "IPTSP Registration - ICC Communication Ltd",
    description:
      "Apply online for IP telephony services from ICC Communication Ltd. Secure and flexible IPTSP solutions.",
  },
});

export default function DownloadIccTalkPage() {
  return (
    <>
      <Header variant="page" activeHref="/contact" />
      <EmbedFrame
        src="https://onnetbdit.com/icctalk/"
        title="Download ICC Talk"
        className="h-[2300px] upto-lg:h-[2850px]"
      />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
