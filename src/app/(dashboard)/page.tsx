import ExecutiveDashboard from "@/components/dashboard/ExecutiveDashboard";
import { getExecutiveDashboard } from "@/data/executiveDashboard";

export default async function Home() {
  const dashboard = await getExecutiveDashboard();

  return <ExecutiveDashboard data={dashboard} />;
}