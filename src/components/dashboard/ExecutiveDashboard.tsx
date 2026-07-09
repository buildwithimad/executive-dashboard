"use client";

import DashboardLayout from "./DashboardLayout";
import { DashboardData } from "@/types/dashboard";

interface ExecutiveDashboardProps {
  data: DashboardData;
}

export default function ExecutiveDashboard({ data }: ExecutiveDashboardProps) {

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--dashboard-bg)]">
    

      <div className="flex flex-1 flex-col overflow-hidden">
       

        <main className="flex-1 overflow-auto">
          <DashboardLayout data={data} />
        </main>
      </div>
    </div>
  );
}