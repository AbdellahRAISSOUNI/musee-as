import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Casablanca Courts-circuits",
  "Casablanca Courts-circuits. Une rencontre au Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
