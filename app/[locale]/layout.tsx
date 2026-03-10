// import { Suspense } from "react";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
// import Header from "../components/Header";
// import Loading from "../components/Loading";
// import "react-phone-input-2/lib/style.css";
// import "../icomoon.css";
import "../icomoon.css";
import "../globals.css";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }


  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider>
          {/* <Header /> */}
          {/* <Suspense fallback={<Loading />}>{children}</Suspense> */}
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
