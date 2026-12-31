import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Casa Drawing",
  "Casa Drawing. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
