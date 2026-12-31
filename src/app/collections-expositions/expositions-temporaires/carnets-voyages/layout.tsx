import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Carnets de voyages et croquis",
  "Carnets de voyages et croquis. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
