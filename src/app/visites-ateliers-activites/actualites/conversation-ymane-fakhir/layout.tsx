import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Conversation(s) avec Ymane Fakhir",
  "Conversation(s) avec Ymane Fakhir. Une actualité du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
