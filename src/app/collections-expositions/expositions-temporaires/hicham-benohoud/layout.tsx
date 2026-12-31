import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Hicham Benohoud",
  "Hicham Benohoud. Une exposition temporaire du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
