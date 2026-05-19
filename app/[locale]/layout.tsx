import { notFound } from "next/navigation";
import {
  getHtmlLang,
  isSupportedLocale,
  SUPPORTED_LOCALES,
} from "../_content/site";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  return <div lang={getHtmlLang(locale)}>{children}</div>;
}
