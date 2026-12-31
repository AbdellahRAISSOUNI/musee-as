import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "La fondation",
  "La Fondation Abderrahman Slaoui, son histoire et le projet du musée.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
