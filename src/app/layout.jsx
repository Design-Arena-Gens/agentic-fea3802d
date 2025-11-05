import './globals.css';
import Providers from '../components/Providers';
import Header from '../components/Header';

export const metadata = {
  title: 'Clothify ? Fashion Ecommerce',
  description: 'Discover curated apparel and accessories with a modern shopping experience.'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="header">
          <Header />
        </div>
        <Providers>
          <main className="container">
            {children}
          </main>
          <footer className="footer">? {new Date().getFullYear()} Clothify. All rights reserved.</footer>
        </Providers>
      </body>
    </html>
  );
}
