import type { Metadata } from 'next';
import '@fontsource-variable/inter';
import '@fontsource-variable/archivo';
import '@fontsource/barlow-condensed/600.css';
import '@fontsource/barlow-condensed/700.css';
import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ChatButton from '../components/ChatButton';

export const metadata: Metadata = {
  metadataBase: new URL('https://storageofamerica.com'),
  icons: { icon: '/images/logo.png' },
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <ChatButton />
      </body>
    </html>
  );
}
