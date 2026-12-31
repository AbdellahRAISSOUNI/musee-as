import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Les cabinets de curiosité",
  "Les cabinets de curiosité. Une des collections permanentes du musée, à découvrir au 12, rue du Parc, Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
