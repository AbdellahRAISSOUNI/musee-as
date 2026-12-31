import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Mémoire des cactus et mystères des cochenilles",
  "Mémoire des cactus et mystères des cochenilles. Une actualité du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
