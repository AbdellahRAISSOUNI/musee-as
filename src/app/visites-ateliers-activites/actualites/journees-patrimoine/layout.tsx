import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "A la (re)découverte des collections",
  "A la (re)découverte des collections. Une actualité du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
