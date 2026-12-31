import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Ateliers d'initiation à la calligraphie",
  "Ateliers d'initiation à la calligraphie. Un atelier artistique du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
