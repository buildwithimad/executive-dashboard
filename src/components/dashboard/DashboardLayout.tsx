"use client";

import React from "react";
import { DashboardData } from "@/types/dashboard";
import SectionHeader from "./sections/SectionHeader"
import PerformanceSnapshot from "./sections/PerformanceSnapshot";
import RevenueConcentration from "./sections/RevenueConcentration";
import ServiceHours from "./sections/ServiceHours";
import DeferredRevenue from "./sections/DeferredRevenue";
import RevenueTrend from "./sections/RevenueTrend";
import ProductMix from "./sections/ProductMix";
import CustomerBase from "./sections/CustomerBase";
import CustomerRetention from "./sections/CustomerRetention";

interface DashboardLayoutProps {
  data: DashboardData;
}

export default function DashboardLayout({ data }: DashboardLayoutProps) {
  return (
    <div className="mx-auto max-w-[1900px] p-2 bg-[#F3F4F6] min-h-screen">
      <div className="flex flex-col xl:grid xl:grid-cols-[1fr_8px_1fr] gap-3">
        {/* LEFT SIDE */}
        <div className="pr-1 w-full overflow-hidden">
          <SectionHeader title="Current Year: Financial & Risk Snapshot" type="gauge" />
          <PerformanceSnapshot kpis={data.kpis} targetRevenue={data.targetRevenue} global={data.global} />
          <RevenueConcentration data={data.revenueConcentration} />
          <div className="mt-3 flex flex-col xl:grid xl:grid-cols-12 gap-3 xl:h-[270px] h-auto">
            <ServiceHours data={data.serviceHours} />
            <DeferredRevenue data={data.deferredRevenue} />
          </div>
        </div>

        {/* CENTER DIVIDER */}
        <div className="hidden xl:flex justify-center items-start pt-8">
          <div className="relative h-[95%] w-[8px] rounded-full bg-gradient-to-b from-gray-500 to-gray-400 border border-gray-600 shadow-inner" />
        </div>

        {/* RIGHT SIDE */}
        <div className="xl:pl-1 w-full overflow-hidden">
          <SectionHeader title="Trends & Structural Risk (2022 → Today)" type="chart" />
          <RevenueTrend data={data.trends} />
          <ProductMix data={data.productMix} />
          <div className="mt-3 flex flex-col xl:grid xl:grid-cols-12 gap-3 xl:h-[312px] mb-4 w-full h-auto">
            <CustomerBase data={data.customerBase} />
            <CustomerRetention retention={data.retention} orderBuckets={data.orderBuckets} />
          </div>
        </div>
      </div>
    </div>
  );
}