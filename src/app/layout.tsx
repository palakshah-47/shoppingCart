import './globals.css';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';
import NavBar from './components/nav/NavBar';
import Footer from './components/footer/Footer';
import { CartProvider } from '../providers/CartProvider';
import { ChatProvider } from '../providers/ChatProvider';
import { Toaster } from 'react-hot-toast';
import { PerformanceMonitor } from './components/PerformanceMonitor';
import { ReactQueryProvider } from './providers';
import ChatWidget from './components/chat/ChatWidget';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  title: 'Online Shopping App - Fingerhut',
  description:
    'Fingerhut online store: shop fashion, home, electronics and more with fast checkout and AI-powered search.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} text-slate-700`}>
        <Toaster
          toastOptions={{
            style: {
              background: 'rgb (51 65 85)',
              color: 'black',
            },
          }}
        />
        <ReactQueryProvider>
          <CartProvider>
            <ChatProvider>
              <div className="flex flex-col min-h-screen min-w-[460px] md:min-w-[760px]">
                <a
                  href="#main-content"
                  className="body-5 focus-ring sr-only z-50 rounded-lg bg-white px-3 py-2 focus:not-sr-only focus:absolute focus:left-2 focus:top-2">
                  Skip to content
                </a>
                <PerformanceMonitor />
                <NavBar />
                <main id="main-content">{children}</main>
                <Footer />
              </div>
              <ChatWidget />
            </ChatProvider>
          </CartProvider>
        </ReactQueryProvider>
      </body>
    </html>
  );
}
