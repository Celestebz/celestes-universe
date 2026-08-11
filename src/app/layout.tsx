import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: "Celeste's Universe", description: 'A living galaxy of digital creations.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
