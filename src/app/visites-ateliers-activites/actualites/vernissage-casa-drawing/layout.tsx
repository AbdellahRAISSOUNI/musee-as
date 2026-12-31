import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Vernissage Casa Drawing",
  "Vernissage Casa Drawing. Une actualité du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
