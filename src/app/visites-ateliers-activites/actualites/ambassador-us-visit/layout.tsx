import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Ambassador of the United States visit",
  "Ambassador of the United States visit. Une actualité du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
