import React, { useMemo } from "react";
import { DashboardData } from "@/types/dashboard";

interface OrderBucketChartProps {
  orderBuckets: DashboardData["orderBuckets"];
}

export default function OrderBucketChart({ orderBuckets }: OrderBucketChartProps) {
  const maxOrderBucket = useMemo(() => {
    if (!orderBuckets?.length) return 1;
    const highest = Math.max(...orderBuckets.map((o) => o.val));
    return highest > 0 ? highest / 0.95 : 1;
  }, [orderBuckets]);

  return (
    <div className="flex-1 mt-4 relative w-full flex flex-col pt-2">
      <h4 className="text-[11px] font-bold text-[#333] mb-1 z-10">
        Customers by Order Bucket
      </h4>

      <div className="relative flex-1 mt-2">
        {/* Y Axis */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[10px] font-semibold text-[#888] pb-[18px]">
          <span>20K</span><span>10K</span><span className="pr-1">0K</span>
        </div>

        {/* Gridlines */}
        <div className="absolute left-[25px] right-0 top-[4px] border-t border-dotted border-[#d1d1d1]"></div>
        <div className="absolute left-[25px] right-0 top-1/2 -translate-y-[8px] border-t border-dotted border-[#d1d1d1]"></div>
        <div className="absolute left-[25px] right-0 bottom-[16px] border-t border-dotted border-[#d1d1d1]"></div>

        {/* Bars */}
        <div className="absolute left-[25px] right-0 top-0 bottom-[18px] flex justify-around items-end z-10 pr-2">
          {orderBuckets.map((bucket, i) => {
            const hStr = maxOrderBucket > 0 ? `${(bucket.val / maxOrderBucket) * 100}%` : "0%";
            // The first bar was specifically red in original
            const isFirst = i === 0;

            return (
              // Using bucket.label instead of index so React knows which exact bar to transition
              <div
                key={bucket.label}
                className="flex flex-col items-center w-[44px] justify-end relative transition-all duration-500 ease-out group"
                style={{ height: hStr }}
              >
                <span className="text-[9px] text-[#888] font-medium absolute -top-[14px]">
                  {bucket.val}
                </span>
                <div className={`w-full h-full ${isFirst ? "bg-[#da0100]" : "bg-[#7f7f7f]"}`}></div>
                <span className="text-[10px] text-[#666] font-medium absolute -bottom-[18px] whitespace-nowrap">
                  {bucket.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}