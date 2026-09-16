import "./globals.css";
import Header from "@/components/common/Header";
import SmoothScrollProvider from "@/components/common/SmoothScrollProvider";

export const metadata = {
  title: "SBD Commercial Avenue | Nawaz Group",
  description: "Southern Business District - Premier Commercial & Modern Spaces in Multan by Nawaz Group",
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
