import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Jeune public",
  "Ateliers pédagogiques et visites scolaires au musée.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
