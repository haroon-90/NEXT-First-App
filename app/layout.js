import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp';

export const metadata = {
  title: 'مکہ الیکٹرک سٹور | موٹر وائنڈنگ اور الیکٹرک سروسز',
  description: 'ہمارے ہاں موٹر وائنڈنگ، پنکھے، واشنگ مشین، اور سولر کا کام تسلی بخش کیا جاتا ہے۔',
  charset: 'UTF-8',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ur" dir="rtl">
      <head>
        <meta name="theme-color" content="#0B3D2E" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Jameel+Noori+Nastaliq&display=swap');
          * {
            font-family: 'Jameel Noori Nastaliq', serif;
          }
        `}</style>
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
