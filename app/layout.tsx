import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Inference Engineering — Learn the systems behind AI', template: '%s | Inference Engineering' },
  description: 'An interactive field guide to AI inference systems, GPU memory, model serving and performance optimisation.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
