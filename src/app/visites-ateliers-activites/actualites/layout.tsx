import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Actualités",
  "Vernissages, conférences, visites et ateliers au Musée Abderrahman Slaoui.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
