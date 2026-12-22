import './globals.css';
export const metadata = { title: 'MADOS — Built for What’s Next', description: 'Software engineering and digital systems since 2023.' };
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover' };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (<html lang="ar" dir="rtl" suppressHydrationWarning><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;800&family=Space+Grotesk:wght@400;500;700&display=swap" /></head><body>{children}</body></html>);
}
