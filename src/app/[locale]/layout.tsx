import type { Metadata } from "next";
import { getCurrentLocale, getI18n } from '../../i18n/locales/server';
import { I18nProviderClient } from '../../i18n/locales/client';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getI18n();

  return {
    title: `${t('footer.brand_name')} - Advanced Football Analysis`,
    description: t('footer.description'),
  };
}

export default async function LocaleLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  return (
    <I18nProviderClient locale={locale}>
      {children}
    </I18nProviderClient>
  );
}