import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import "./theme-light.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "دری کامیونیتی یک حرکت متن‌باز برای ساخت ابزارها، منابع و تجربه‌های دیجیتال مفید به زبان‌های دری و پشتو است.";

export const metadata: Metadata = {
  metadataBase: new URL("https://daricommunity.vercel.app"),
  title: {
    default: "Dari Community | دری کامیونیتی",
    template: "%s | Dari Community",
  },
  description,
  applicationName: "Dari Community",
  openGraph: {
    type: "website",
    siteName: "Dari Community",
    title: "Dari Community | دری کامیونیتی",
    description,
    locale: "fa_AF",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dari Community | دری کامیونیتی",
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("dc-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
