import type { Metadata } from 'next';
import './globals.css';

/**
 * Elegant fonts: Amiri (calligraphy) & Cormorant Garamond (serif)
 * Loaded at runtime - build works offline
 */
export const metadata: Metadata = {
  title: 'आमंत्रण पत्र - Wedding Invitation',
  description: 'अपने परिवारों के आशीर्वाद से - विवाह आमंत्रण',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="hi" dir="ltr">
      <body className="antialiased" style={{ fontFamily: "'Mangal', 'Nirmala UI', 'Arial Unicode MS', 'Noto Sans Devanagari', sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
