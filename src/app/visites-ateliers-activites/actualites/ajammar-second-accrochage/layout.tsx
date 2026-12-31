import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta(
  "AJAMMAR, second accrochage",
  "AJAMMAR, second accrochage. Une actualité du Musée Abderrahman Slaoui, à Casablanca.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
