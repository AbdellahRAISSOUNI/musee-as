import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Portraits Croisés",
  "Portraits Croisés. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
