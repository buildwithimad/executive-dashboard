import React from "react";
import { DashboardData } from "@/types/dashboard";
import KPIGrid from "./KPIGrid";
import TargetRevenue from "./TargetRevenue";

interface PerformanceSnapshotProps {
  kpis: DashboardData["kpis"];
  targetRevenue: DashboardData["targetRevenue"];
  global: DashboardData["global"];
}

export default React.memo(function PerformanceSnapshot({ kpis, targetRevenue, global }: PerformanceSnapshotProps) {
  return (
    <div className="flex flex-col xl:grid xl:h-[280px] xl:grid-cols-[8.6fr_2.4fr] gap-4 xl:gap-2 mb-4">
      <KPIGrid kpis={kpis} />
      <TargetRevenue targetRevenue={targetRevenue} global={global} />
    </div>
  );
});