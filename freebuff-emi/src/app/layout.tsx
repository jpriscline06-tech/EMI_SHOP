import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CartProvider } from '@/lib/cart-context';
import { ToastProvider } from '@/lib/toast-context';
import PageTransition from '@/components/PageTransition';
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-body',
  weight: ['400', '500', '600'],
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
  weight: ['600', '700'],
});

export const viewport: Viewport = {
  themeColor: '#1E5128',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Emi Market — Céréales bio du producteur à votre table',
  description:
    "Du champ du producteur à votre table — L'authenticité des céréales locales, sans compromis sur la qualité — 100% Bio",
  applicationName: 'Emi Market',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Emi Market',
  },
  icons: {
    apple: '/icon-192.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfairDisplay.variable}`}>
      <body >
        <CartProvider>
          <ToastProvider>
            <ServiceWorkerRegister />
            <Header />
            <main >
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
          </ToastProvider>
        </CartProvider>
      </body>
    </html>
  );
}
