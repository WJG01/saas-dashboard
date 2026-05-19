import './globals.css';

export const metadata = {
  title: 'Nimbus — SaaS Dashboard',
  description: 'A simple SaaS dashboard with a cute agent assistant',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
