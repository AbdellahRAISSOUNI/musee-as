import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Infos pratiques",
  "Horaires, tarifs, accès, café et boutique du musée, 12, rue du Parc à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
