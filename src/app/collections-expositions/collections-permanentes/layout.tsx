import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "Collections permanentes",
  "Bijoux marocains, céramique de Fès, affiches orientalistes, flacons de khôl et cabinets de curiosité.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
