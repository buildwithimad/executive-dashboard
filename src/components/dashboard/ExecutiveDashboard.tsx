"use client";

import { useState } from "react";

import Header from "./Header";
import Sidebar from "./Sidebar";
import DashboardLayout from "./DashboardLayout";

export default function ExecutiveDashboard() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--dashboard-bg)]">

      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div className="flex flex-1 flex-col overflow-hidden">

        <Header
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        <main className="flex-1 overflow-auto">
          <DashboardLayout />
        </main>

      </div>

    </div>
  );
}