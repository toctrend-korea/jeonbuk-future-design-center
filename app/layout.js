import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: '전북미래설계센터 | 정책을 넘어, 프로젝트로',
  description:
    '전북의 잠재력을 연결하고, 자산을 가치로 전환하여 지역이 주도하는 지속가능한 미래를 만들어갑니다. 전북펀드7조포럼 전북미래설계센터.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
