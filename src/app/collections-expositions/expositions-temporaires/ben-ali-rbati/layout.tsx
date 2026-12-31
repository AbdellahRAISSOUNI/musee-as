import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Mohamed Ben Ali R'bati",
  "Mohamed Ben Ali R'bati. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
