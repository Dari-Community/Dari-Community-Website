import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import "../theme-light.css";
import { getDictionary } from "@/dictionaries";
import { hasLocale, localeMeta, locales, localePath } from "@/lib/i18n";
import { I18nProvider } from "@/components/i18n-provider";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = await getDictionary(lang);
  return {
    metadataBase: new URL("https://daricommunity.vercel.app"),
    title: { default: t.meta.title, template: "%s | Dari Community" },
    description: t.meta.description,
    applicationName: "Dari Community",
    alternates: {
      canonical: localePath(lang, "/"),
      languages: { "fa-AF": "/", "ps-AF": "/ps", en: "/en", "x-default": "/" },
    },
    openGraph: { type: "website", siteName: "Dari Community", title: t.meta.title, description: t.meta.description, locale: localeMeta[lang].og, url: localePath(lang, "/") },
    twitter: { card: "summary_large_image", title: t.meta.title, description: t.meta.description },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = await getDictionary(lang);
  const meta = localeMeta[lang];
  return (
    <html lang={meta.htmlLang} dir={meta.dir} data-theme="dark" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("dc-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}` }} />
      </head>
      <body className="min-h-full flex flex-col">
        <I18nProvider lang={lang} t={t}>{children}</I18nProvider>
      </body>
    </html>
  );
}
