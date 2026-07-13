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
    <div className="rounded-sm border w-full p-4 border-[#e2e2e2] h-[260px] bg-white flex w-fit overflow-auto font-sans text-[#333]">
    <div className="rounded-none border border-[#a3a3a3] bg-white flex w-fit  font-sans text-[#333] shadow-sm">
      {/* Left Dark Sidebar Label */}
      <div className="w-[44px] bg-[#6c6d70] flex items-center justify-center shrink-0">
        <div className="-rotate-90 whitespace-nowrap text-[11px] font-bold text-white text-center leading-[1.2] tracking-wide">
          Net Sales Breakdown by<br />Product
        </div>
      </div>
      
      {/* Main Table */}
      <table className="text-left text-[11px] border-collapse bg-white m-0">
        <thead>
          <tr className="border-b-[1.5px] border-[#a3a3a3]">
            <th className="px-2 py-1 font-normal align-bottom border-r border-[#a3a3a3] min-w-[210px]">slug</th>
            <th className="px-2 py-1 font-normal align-bottom w-[80px]">2025</th>
            <th className="px-2 py-1 font-normal align-bottom border-l border-dotted border-[#a3a3a3] w-[60px]">2026</th>
            <th className="px-2 py-1 font-bold align-bottom border-l border-[#a3a3a3] w-[80px]">
              <div className="flex flex-col items-start leading-none">
                <span>Total</span>
                <div className="mt-[3px] ml-[1px] w-0 h-0 border-l-[3.5px] border-l-transparent border-r-[3.5px] border-r-transparent border-t-[4.5px] border-t-black block"></div>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          {data?.map((row) => {
            // Dynamically calculate width with a safeguard against dividing by zero
            const widthStr = productMixStats.max25 > 0 ? `${(row.y25 / productMixStats.max25) * 95}%` : "0%";
            
            return (
              <tr key={row.slug} className="border-b border-[#e5e5e5] hover:bg-gray-50 transition-colors duration-200">
                <td className="px-2 py-[3px] border-r border-[#a3a3a3] truncate">
                  {row.slug}
                </td>
                
                {/* 2025 Column with inline Bar Chart */}
                <td className="p-0 relative h-[22px]">
                  <div 
                    className="absolute left-[1px] top-[2px] bottom-[2px] bg-[#d1bc9b] transition-all duration-500 ease-out" 
                    style={{ width: widthStr }}
                  ></div>
                  <div className="relative z-10 text-right pr-2 h-full flex items-center justify-end">
                    {formatNum(row.y25)}K
                  </div>
                </td>
                
                {/* 2026 Column */}
                <td className="p-0 relative border-l border-dotted border-[#a3a3a3]">
                  <div className="text-right pr-2 h-full flex items-center justify-end">
                    {formatNum(row.y26)}K
                  </div>
                </td>
                
                {/* Total Column */}
                <td className="px-2 py-[3px] text-right font-bold text-black border-l border-[#a3a3a3]">
                  {formatNum(row.y25 + row.y26)}K
                </td>
              </tr>
            );
          })}
          
          {/* Bottom Total Row */}
          <tr className="border-t-[1.5px] border-[#a3a3a3] font-bold text-black bg-white">
            <td className="px-2 py-1.5 border-r border-[#a3a3a3]">Total</td>
            <td className="px-2 py-1.5 text-right">
              {formatNum(productMixStats.sum25)}K
            </td>
            <td className="px-2 py-1.5 text-right border-l border-dotted border-[#a3a3a3]">
              {formatNum(productMixStats.sum26)}K
            </td>
            <td className="px-2 py-1.5 text-right border-l border-[#a3a3a3]">
              {formatNum(productMixStats.sumTotal)}K
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    </div>
  );
});