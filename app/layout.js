import './globals.css';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Lumière — Fine Jewelry',
  description: 'Timeless luxury jewelry crafted with precision and passion. Shop rings, necklaces, earrings, and bracelets.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main style={{ minHeight: 'calc(100vh - var(--header-height))' }}>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
