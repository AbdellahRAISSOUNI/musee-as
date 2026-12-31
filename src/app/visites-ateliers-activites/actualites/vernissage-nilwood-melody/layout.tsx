import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Vernissage Nilwood Melody",
  "Nilwood Melody. Une actualité du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
