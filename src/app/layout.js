import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'PujaConnect - Online Pandit Booking',
  description: 'Book verified Pandits for holy rituals online',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 antialiased">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  );
}