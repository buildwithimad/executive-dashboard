import React, { useMemo } from "react";
import { DashboardData } from "@/types/dashboard";

interface ProductMixProps {
  data: DashboardData["productMix"];
}

export default React.memo(function ProductMix({ data }: ProductMixProps) {
  const productMixStats = useMemo(() => {
    let max25 = 0;
    let sum25 = 0;
    let sum26 = 0;
    let sumTotal = 0;

    // Safety check for dynamic data rendering
    if (data?.length) {
      data.forEach((p) => {
        if (p.y25 > max25) max25 = p.y25;
        sum25 += p.y25;
        sum26 += p.y26;
        sumTotal += p.y25 + p.y26;
      });
    }

    return { max25, sum25, sum26, sumTotal };
  }, [data]);

  const formatNum = (num: number) => num.toLocaleString();

  return (
    <div className="rounded-lg border border-[#e2e2e2] bg-white flex overflow-hidden mb-3 h-[260px] w-full relative transition-all duration-300">
      <div className="flex w-full overflow-x-auto min-w-[500px]">
        {/* Left Dark Sidebar Label */}
        <div className="w-[34px] bg-[#6c6d70] flex items-center justify-center shrink-0">
          <div className="-rotate-90 whitespace-nowrap text-[11px] font-bold text-white text-center leading-[1.2] tracking-wider">
            Net Sales Breakdown by<br />Product last 2 years
          </div>
        </div>
        
        {/* Main Table */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden">
          <table className="w-full text-left text-[11px] border-collapse h-full">
            <thead>
              <tr className="border-b border-[#a3a3a3] text-[#333]">
                <th className="p-1 pl-2 font-medium w-[45%] align-bottom pb-1.5">slug</th>
                <th className="p-1 pl-1 font-medium w-[18%] border-l border-[#a3a3a3] align-bottom pb-1.5">2025</th>
                <th className="p-1 pl-1 font-medium w-[17%] border-l border-dotted border-[#888] align-bottom pb-1.5">2026</th>
                <th className="p-1 pl-2 font-bold w-[20%] border-l border-[#a3a3a3] align-top pt-[4px]">
                  <div className="flex flex-col items-start leading-none">
                    <span>Total</span>
                    <div className="mt-[3px] ml-[1px] w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-t-[4.5px] border-t-[#222] block"></div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {data?.map((row) => {
                // Dynamically calculate width with a safeguard against dividing by zero
                const widthStr = productMixStats.max25 > 0 ? `${(row.y25 / productMixStats.max25) * 95}%` : "0%";
                
                return (
                  // Use row.slug instead of index for stable animation tracking
                  <tr key={row.slug} className="border-b border-[#e5e5e5] hover:bg-gray-50 transition-colors duration-200">
                    <td className="p-0.5 pl-2 text-[#333] border-r border-[#a3a3a3] truncate">
                      {row.slug}
                    </td>
                    
                    {/* 2025 Column with inline Bar Chart */}
                    <td className="p-0 relative h-[21px]">
                      <div className="absolute left-0 top-0 bottom-0 border-l-[1.5px] border-dotted border-[#888] z-10"></div>
                      
                      {/* CSS transition added here to make the bar animate smoothly */}
                      <div 
                        className="absolute left-[1px] top-[2px] bottom-[2px] bg-[#c8b28f] transition-all duration-500 ease-out" 
                        style={{ width: widthStr }}
                      ></div>
                      
                      <div className="relative z-20 text-right pr-2 text-[#111] flex items-center justify-end h-full transition-all duration-300">
                        {formatNum(row.y25)}K
                      </div>
                    </td>
                    
                    {/* 2026 Column */}
                    <td className="p-0 relative border-l-[1.5px] border-dotted border-[#888]">
                      <div className="relative z-20 text-right pr-2 text-[#111] flex items-center justify-end h-full transition-all duration-300">
                        {formatNum(row.y26)}K
                      </div>
                    </td>
                    
                    {/* Total Column */}
                    <td className="p-0.5 pr-2 text-right font-extrabold text-[#111] border-l border-[#a3a3a3] transition-all duration-300">
                      {formatNum(row.y25 + row.y26)}K
                    </td>
                  </tr>
                );
              })}
              
              {/* Bottom Total Row */}
              <tr className="border-t-[1.5px] border-[#a3a3a3] font-bold text-[#111]">
                <td className="py-1.5 pl-2 border-r border-[#a3a3a3]">Total</td>
                <td className="py-1.5 pr-2 text-right relative">
                  <div className="absolute left-0 top-0 bottom-0 border-l-[1.5px] border-dotted border-[#888] z-10"></div>
                  <span className="transition-all duration-300">{formatNum(productMixStats.sum25)}K</span>
                </td>
                <td className="py-1.5 pr-2 text-right border-l-[1.5px] border-dotted border-[#888]">
                  <span className="transition-all duration-300">{formatNum(productMixStats.sum26)}K</span>
                </td>
                <td className="py-1.5 pr-2 text-right font-extrabold border-l border-[#a3a3a3]">
                  <span className="transition-all duration-300">{formatNum(productMixStats.sumTotal)}K</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
});