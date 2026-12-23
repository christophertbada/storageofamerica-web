import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/archivo';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ChatButton from '../components/ChatButton';
import ThemeSwitch from '../components/ThemeSwitch';

export const metadata: Metadata = {
  metadataBase: new URL('https://storageofamerica.com'),
  icons: { icon: '/images/logo.png' },
};

const defaultTheme = process.env.NEXT_PUBLIC_DEFAULT_THEME === 'b' ? 'b' : 'a';
const showSwitch = process.env.SITE_LIVE !== 'true';
// Applies a saved look before the page paints, so there is no flash.
const themeScript = `try{var t=new URLSearchParams(location.search).get('theme')||localStorage.getItem('soa-theme');if(t==='a'||t==='b'){document.documentElement.dataset.theme=t;localStorage.setItem('soa-theme',t)}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme={defaultTheme} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatButton />
        {showSwitch && <ThemeSwitch />}
      </body>
    </html>
  );
}
