import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Le Projet de Musée",
  "Le Projet de Musée, au Musée Abderrahman Slaoui, 12, rue du Parc à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
