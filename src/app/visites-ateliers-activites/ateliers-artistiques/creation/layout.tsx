import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Ateliers de création au Musée",
  "Ateliers de création au Musée. Un atelier artistique du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
