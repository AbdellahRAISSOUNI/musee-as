import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Conférence: L'art contemporain marocain",
  "Conférence: L'art contemporain marocain. Une actualité du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
