import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Journées du Patrimoine",
  "Journées du Patrimoine. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
