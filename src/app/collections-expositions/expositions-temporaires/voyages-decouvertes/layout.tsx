import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Voyages et Découvertes",
  "Voyages et Découvertes. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
