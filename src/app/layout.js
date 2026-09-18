import "./globals.css";
import Header from "@/components/common/Header";
import SmoothScrollProvider from "@/components/common/SmoothScrollProvider";

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NEXT_PUBLIC_APP_URL && !process.env.NEXT_PUBLIC_APP_URL.includes("localhost")
      ? process.env.NEXT_PUBLIC_APP_URL
      : "https://sbdcommercialavenue.com")
  ),
  title: "SBD Commercial Avenue: DHA Multan | Commercial & Living",
  description:
    "Own DHA Multan’s Main Boulevard. SBD Commercial Avenue offers double-height shops with mezzanines and luxury apartments. 30% booking. Download payment plans.",
  openGraph: {
    title: "SBD Commercial Avenue: DHA Multan | Commercial & Living",
    description:
      "Own DHA Multan’s Main Boulevard. SBD Commercial Avenue offers double-height shops with mezzanines and luxury apartments. 30% booking. Download payment plans.",
    type: "website",
    locale: "en_PK",
    siteName: "SBD Commercial Avenue",
  },
  twitter: {
    card: "summary_large_image",
    title: "SBD Commercial Avenue: DHA Multan | Commercial & Living",
    description:
      "Own DHA Multan’s Main Boulevard. SBD Commercial Avenue offers double-height shops with mezzanines and luxury apartments. 30% booking. Download payment plans.",
  },
  verification: {
    google: "wZE66IKiX0xge9C0wT0OG56EHnRPO0JJDvJhUB7A8Vc",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png" },
    ],
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="antialiased dark"
    >
      <body className="bg-black text-white selection:bg-amber-400 selection:text-black">
        <SmoothScrollProvider>
          <Header />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
