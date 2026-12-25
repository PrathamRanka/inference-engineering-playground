import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Inference Engineering — Learn the systems behind AI',
  description: 'An interactive, open-source learning experience for understanding how modern AI models are served, optimised, and scaled.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
