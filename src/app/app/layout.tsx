import { DashboardNav } from "@/components/layout/dashboard-layout";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <DashboardNav>{children}</DashboardNav>;
}
