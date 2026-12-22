import type {Metadata} from 'next';
import './globals.css'; // Global styles

export const metadata: Metadata = {
  title: 'ATTENTIONAL SHIELD // eWMT',
  description: 'Emotional Working Memory Training (eWMT) — Dual, Tri, and Quad N-Back cognitive training with affective stimuli and background audio distractors.',
  openGraph: {
    title: 'ATTENTIONAL SHIELD // eWMT',
    description: 'Emotional Working Memory Training (eWMT) — Dual, Tri, and Quad N-Back cognitive training with affective stimuli and background audio distractors.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ATTENTIONAL SHIELD // eWMT',
    description: 'Emotional Working Memory Training (eWMT) — Dual, Tri, and Quad N-Back cognitive training with affective stimuli and background audio distractors.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
