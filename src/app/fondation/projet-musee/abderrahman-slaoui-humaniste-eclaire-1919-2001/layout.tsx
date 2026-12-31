import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Abderrahman Slaoui",
  "Abderrahman Slaoui, au Musée Abderrahman Slaoui, 12, rue du Parc à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
