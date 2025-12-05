import './globals.css';
import Link from 'next/link';
import { Metadata } from 'next';
import { ThemeProvider } from '../components/theme-provider';

export const metadata: Metadata = {
  title: 'EN Learning Library',
  description: 'Open English learning site: vocab, reading, speaking.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-cream text-slate-800 dark:bg-slate-900 dark:text-slate-100 font-sans selection:bg-pastel-pink selection:text-white">
        <ThemeProvider>
          <header className="sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b-4 border-pastel-blue dark:border-slate-700">
            <nav className="mx-auto max-w-6xl px-4 py-4 flex items-center gap-4">
              <Link href="/" className="text-2xl font-bold text-pastel-purple-dark dark:text-pastel-purple hover:scale-105 transition-transform">
                📚 EN Library
              </Link>
              <div className="hidden md:flex gap-2 text-base font-medium">
                <NavLink href="/vocabulary" color="bg-pastel-yellow">Vocabulary</NavLink>
                <NavLink href="/reading" color="bg-pastel-mint">Reading</NavLink>
                <NavLink href="/speaking" color="bg-pastel-pink">Speaking</NavLink>
                <NavLink href="/resources" color="bg-pastel-blue">Resources</NavLink>
                <NavLink href="/upload" color="bg-slate-100 dark:bg-slate-800">Upload</NavLink>
                <NavLink href="/about" color="bg-slate-100 dark:bg-slate-800">About</NavLink>
              </div>
              <div className="ml-auto">
                <button id="theme-toggle" className="rounded-full border-2 border-slate-300 px-3 py-1 text-xs font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                  🌗 Theme
                </button>
              </div>
            </nav>
          </header>
          <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}

function NavLink({ href, children, color }: { href: string; children: React.ReactNode; color: string }) {
  return (
    <Link 
      href={href} 
      className={`px-4 py-2 rounded-2xl ${color} text-slate-700 dark:text-slate-200 dark:bg-opacity-20 hover:-translate-y-1 hover:shadow-cartoon transition-all border-2 border-transparent hover:border-current`}
    >
      {children}
    </Link>
  );
}
