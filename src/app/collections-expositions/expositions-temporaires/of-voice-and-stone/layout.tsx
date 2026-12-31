import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Of Voice & Stone",
  "Of Voice & Stone. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
