import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Stock SIP & Crypto Analysis",
  description: "Track SIP investments and analyze crypto markets",
};

const navItems = [
  { href: "/", label: "Dashboard" },
  { href: "/sip", label: "SIP Calculator" },
  { href: "/crypto", label: "Crypto Analysis" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="app-shell">
          <header className="app-header">
            <div>
              <p className="eyebrow">Investment workspace</p>
              <h1>Stock SIP & Crypto Analysis</h1>
            </div>
            <nav className="app-nav" aria-label="Primary">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </header>
          <main className="app-main">{children}</main>
        </div>
      </body>
    </html>
  );
}
