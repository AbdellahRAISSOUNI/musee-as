import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Maroc et autres sites",
  "Maroc et autres sites. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
