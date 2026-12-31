import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Tempus Fugit",
  "Tempus Fugit au Musée Abderrahman Slaoui.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
