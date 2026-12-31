import { pageMeta } from '@/lib/seo';

export const metadata = {
  ...pageMeta('Recherche', 'Rechercher sur le site du musée.'),
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
