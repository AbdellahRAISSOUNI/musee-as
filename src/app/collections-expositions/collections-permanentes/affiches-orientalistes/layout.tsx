import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Affiches orientalistes",
  "Affiches orientalistes. Une des collections permanentes du musée, à découvrir au 12, rue du Parc, Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
