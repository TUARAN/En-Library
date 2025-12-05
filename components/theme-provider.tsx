"use client";
import { useEffect, useState } from 'react';
import { clsx } from 'clsx';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const preferDark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDark(preferDark);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  useEffect(() => {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const handler = () => {
      const next = !dark;
      setDark(next);
      localStorage.setItem('theme', next ? 'dark' : 'light');
    };
    btn.addEventListener('click', handler);
    return () => btn.removeEventListener('click', handler);
  }, [dark]);
  return <div className={clsx(dark && 'dark')}>{children}</div>;
}
