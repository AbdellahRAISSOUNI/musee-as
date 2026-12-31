import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Flacons de khôl et tabatières",
  "Flacons de khôl et tabatières. Une des collections permanentes du musée, à découvrir au 12, rue du Parc, Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
