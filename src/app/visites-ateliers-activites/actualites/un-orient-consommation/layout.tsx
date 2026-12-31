import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Un orient de consommation",
  "Un orient de consommation. Une actualité du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
