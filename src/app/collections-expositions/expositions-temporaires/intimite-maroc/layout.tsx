import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Dans l'intimité du Maroc",
  "Dans l'intimité du Maroc. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
