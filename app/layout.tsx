import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'H/P Bloggey', description: 'Read, write, and share stories with H/P Bloggey.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
