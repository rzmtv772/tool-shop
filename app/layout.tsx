import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'ToolMe Marketplace',
  description: 'Vendor marketplace with GitHub-style authentication.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-950 text-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <header className="mb-10 flex flex-col gap-4 border-b border-slate-800 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-400">ToolMe</p>
              <h1 className="text-3xl font-semibold">Vendor marketplace for modern creators</h1>
            </div>
            <nav className="flex flex-wrap gap-4 text-sm text-slate-300">
              <a href="/" className="hover:text-white">Home</a>
              <a href="/about" className="hover:text-white">About</a>
              <a href="/faq" className="hover:text-white">FAQ</a>
              <a href="/contact" className="hover:text-white">Contact</a>
              <a href="/dashboard" className="hover:text-white">Dashboard</a>
              <a href="/vendor/apply" className="hover:text-white">Become a Vendor</a>
            </nav>
          </header>
          {children}
          <footer className="mt-16 border-t border-slate-800 pt-8 text-sm text-slate-500">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p>&copy; 2026 ToolMe. Built for creators, vendors, and marketplace teams.</p>
              <div className="flex flex-wrap gap-4 text-slate-400">
                <a href="/about" className="hover:text-white">About</a>
                <a href="/faq" className="hover:text-white">FAQ</a>
                <a href="/contact" className="hover:text-white">Contact</a>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
