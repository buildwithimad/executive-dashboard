import React, { useMemo } from "react";
import { DashboardData } from "@/types/dashboard";
import ShareCard from "./ShareCard";
import RevenueTable from "./RevenueTable";

interface RevenueConcentrationProps {
  data: DashboardData["revenueConcentration"];
}

export default React.memo(function RevenueConcentration({ data }: RevenueConcentrationProps) {
  const revConcStats = useMemo(() => {
    let customers = 0;
    let orders = 0;
    let sales = 0;
    let revSum = 0;
    let marginSum = 0;
    let maxOrders = 0;

    // Safety check for robustness when data updates dynamically
    if (data?.products) {
      data.products.forEach((p) => {
        customers += p.customers;
        orders += p.orders;
        sales += p.sales;
        revSum += p.sales * p.revPercent;
        marginSum += p.sales * p.marginPercent;
        if (p.orders > maxOrders) maxOrders = p.orders;
      });
    }

    return {
      customers,
      orders,
      sales,
      avgRev: sales > 0 ? (revSum / sales).toFixed(1) : "0",
      avgMargin: sales > 0 ? (marginSum / sales).toFixed(1) : "0",
      maxOrders,
    };
  }, [data]);

  return (
    <div className="rounded-lg border border-[#e2e2e2] bg-white shadow-sm flex flex-col pt-3 pb-3 mb-3 w-full overflow-x-auto transition-all duration-300">
      <div className="min-w-[700px]">
        <h3 className="text-center font-bold text-[15px] text-[#111] mb-3">
          Revenue Concentration & Product Dependency
        </h3>
        <div className="flex px-3 gap-4">
          <div className="w-[150px] flex flex-col gap-4 justify-center">
            <ShareCard title="Top 5 Products share of total orders:" value={data.top5OrdersShare} />
            <ShareCard title="Top 5 Products share of total net sales:" value={data.top5SalesShare} mt />
          </div>
          <RevenueTable products={data.products} stats={revConcStats} />
        </div>
      </div>
    </div>
  );
});