import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Rencontres",
  "Rencontres, conférences et échanges au Musée Abderrahman Slaoui.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
