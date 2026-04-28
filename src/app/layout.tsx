import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import Footer from '@/components/layout/Footer';
import ChatBox from '@/components/ui/ChatBox';
import { CartProvider } from '@/context/CartContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MATHULLYAM - Premium Brown Sugar',
  description: 'Pure, organic, and premium quality brown sugar.',
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          <Header />
          <main style={{ minHeight: 'calc(100vh - 124px)', paddingBottom: '70px' }}>
            {children}
          </main>
          <Footer />
          <BottomNav />
          <ChatBox />
        </CartProvider>
      </body>
    </html>
  );
}
