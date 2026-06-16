import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'School SAS — Student Administration System for Kenyan Schools',
  description: 'Modern school management platform. Manage students, teachers, fees, exams, and communication — all in one place.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#0a0f1a] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
