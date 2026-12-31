import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Un Orient de consommation",
  "Un Orient de consommation. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
