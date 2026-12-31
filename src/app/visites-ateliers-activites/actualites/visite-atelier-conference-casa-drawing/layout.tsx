import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Visite, atelier et conférence autour de Casa Drawing",
  "Visite, atelier et conférence autour de Casa Drawing. Une actualité du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
