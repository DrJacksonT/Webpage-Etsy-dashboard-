import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

const siteTitle = 'Private Etsy POD Operations Dashboard';
const siteDescription =
  'A static project information site for a private internal Etsy print-on-demand operations dashboard used by one shop owner.';

export const metadata: Metadata = {
  title: {
    default: siteTitle,
    template: `%s | ${siteTitle}`,
  },
  description: siteDescription,
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: 'website',
    siteName: siteTitle,
  },
};

function Mark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" role="img">
        <path d="M7 7.5h10M7 12h10M7 16.5h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <rect x="4" y="3.5" width="16" height="17" rx="3" stroke="currentColor" strokeWidth="2" />
      </svg>
    </span>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container nav" aria-label="Site navigation">
            <Link href="/" className="brand">
              <Mark />
              <span>Etsy POD Operations</span>
            </Link>
            <nav className="nav-links" aria-label="Primary navigation">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </nav>
          </div>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <span>Private internal seller tool. Not available for public signup.</span>
            <nav className="footer-links" aria-label="Footer navigation">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
