import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Visites, ateliers et activités",
  "Visites guidées, ateliers artistiques, rencontres et privatisation.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
