import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Ils Parlent de Nous",
  "Les articles de presse consacrés au Musée Abderrahman Slaoui.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
