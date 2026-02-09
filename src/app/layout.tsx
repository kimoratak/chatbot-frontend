import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ระบบบริการนักศึกษา | Student Service Chatbot',
  description: 'แชทบอท AI สำหรับตอบคำถามบริการนักศึกษา ลงทะเบียนเรียน ค่าเทอม ทุนการศึกษา และอื่นๆ',
  keywords: ['chatbot', 'student service', 'university', 'registration', 'scholarship'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body className="min-h-screen bg-mesh">
        {children}
      </body>
    </html>
  );
}
