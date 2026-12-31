import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "CONFÉRENCE - La spiritualité en Islam",
  "CONFÉRENCE - La spiritualité en Islam. Une rencontre au Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
