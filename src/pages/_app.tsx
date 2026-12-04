import type { AppProps } from 'next/app';
import { useState } from 'react';
import { I18nextProvider } from 'react-i18next';
import { ThemeProvider } from 'next-themes';
import { HoverSound } from '../components/hover-sound';
import { SiteLayout } from '../components/site-layout';
import { createPortfolioI18n } from '../i18n';
import '../styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  const [i18n] = useState(createPortfolioI18n);

  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider attribute="data-theme" defaultTheme="system" enableSystem>
        <HoverSound />
        <SiteLayout>
          <Component {...pageProps} />
        </SiteLayout>
      </ThemeProvider>
    </I18nextProvider>
  );
}
