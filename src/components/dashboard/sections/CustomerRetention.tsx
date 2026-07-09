import React from "react";
import { DashboardData } from "@/types/dashboard";
import RetentionChart from "./RetentionChart";
import OrderBucketChart from "./OrderBucketChart";

interface CustomerRetentionProps {
  retention: DashboardData["retention"];
  orderBuckets: DashboardData["orderBuckets"];
}

export default React.memo(function CustomerRetention({ retention, orderBuckets }: CustomerRetentionProps) {
  return (
    <div className="xl:col-span-6 rounded-lg border border-[#e2e2e2] bg-white p-4 flex flex-col w-full h-[312px] xl:h-full transition-all duration-300">
      <h3 className="text-[14px] font-bold text-center text-[#333] mb-2 tracking-wide">
        Customer Retention Structure
      </h3>
      <div className="flex items-center justify-center gap-4 text-[10px] font-medium text-[#666] mb-3">
        <span className="flex items-center gap-1"><div className="w-[10px] h-[10px] rounded-full bg-[#415e5a]"></div> Repeat Customers (&gt;2 Orders)</span>
        <span className="flex items-center gap-1"><div className="w-[10px] h-[10px] rounded-full bg-[#8c7b55]"></div> Customers (Exactly 1 Order)</span>
      </div>
      <RetentionChart retention={retention} />
      <OrderBucketChart orderBuckets={orderBuckets} />
    </div>
  );
});