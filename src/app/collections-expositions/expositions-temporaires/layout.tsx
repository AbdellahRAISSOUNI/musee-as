import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Expositions temporaires",
  "Les expositions du musée, de la photographie au dessin.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
