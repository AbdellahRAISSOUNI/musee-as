import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Madame Lifeguide Maroc",
  "Madame Lifeguide Maroc. Le Musée Abderrahman Slaoui dans la presse.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
