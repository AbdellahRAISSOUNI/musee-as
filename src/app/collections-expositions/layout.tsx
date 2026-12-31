import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Collections et expositions",
  "Les collections permanentes et les expositions temporaires du musée, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
