import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "H24 info avec Le Figaro",
  "H24 info avec Le Figaro. Le Musée Abderrahman Slaoui dans la presse.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
