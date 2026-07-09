import React, { useMemo } from "react";
import { DashboardData } from "@/types/dashboard";

interface DeferredRevenueProps {
  data: DashboardData["deferredRevenue"];
}

export default React.memo(function DeferredRevenue({ data }: DeferredRevenueProps) {
  const maxDefRevByYear = useMemo(() => {
    if (!data?.byYear?.length) return 1;
    return Math.max(...data.byYear.map((d) => d.val));
  }, [data]);

  const totalLiability = useMemo(() => {
    if (!data?.liability?.length) return 0;
    return data.liability.reduce((sum, d) => sum + d.val, 0);
  }, [data]);

  return (
    <div className="xl:col-span-8 rounded-lg border border-[#be2222] bg-white shadow-sm p-[10px] flex flex-col w-full h-full transition-all duration-300">
      
      {/* Top Row */}
      <div className="flex flex-col sm:flex-row gap-[8px] md:gap-[10px] mb-4 md:mb-5">
        <div className="w-full sm:w-[45%] bg-[#cccccc] rounded-[6px] p-2 flex items-center justify-center text-center">
          <span className="font-extrabold text-[12px] md:text-[15px] text-[#111] leading-tight">
            Deferred Revenue &<br />Service Liability
          </span>
        </div>
        <div className="flex-1 flex gap-[8px] md:gap-[10px]">
          <div className="flex-1 bg-[#be2222] text-white rounded-[6px] py-2 md:py-3 flex flex-col items-center justify-center shadow-sm">
            <span className="text-[20px] md:text-[26px] font-bold leading-none mb-1 md:mb-1.5 transition-all duration-300">
              {data.totalDeferred}K
            </span>
            <span className="text-[9px] md:text-[11px] font-semibold tracking-wide">Deferred Revenue</span>
          </div>
          <div className="flex-1 bg-[#be2222] text-white rounded-[6px] py-2 md:py-3 flex flex-col items-center justify-center shadow-sm">
            <span className="text-[20px] md:text-[26px] font-bold leading-none mb-1 md:mb-1.5 transition-all duration-300">
              {data.ozeesalon}K
            </span>
            <span className="text-[9px] md:text-[11px] font-semibold tracking-wide">Ozeesalon</span>
          </div>
        </div>
      </div>
      
      {/* Charts Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
        
        {/* Left Chart: Orders by Year */}
        <div>
          <div className="text-[10px] md:text-[11px] font-bold text-[#111] mb-3 md:mb-4 leading-tight">
            Orders (Invoices) by Year (Liability<br />&gt;3Months)
          </div>
          <div className="relative z-0 pl-1">
            {/* Background vertical dotted line */}
            <div className="absolute left-[28px] md:left-[38px] top-1 bottom-1 w-[1.5px] bg-[#fca5a5] -z-10"></div>
            
            <div className="flex flex-col gap-[10px] md:gap-[14px]">
              {data.byYear.map((d) => {
                const widthPercent = (d.val / maxDefRevByYear) * 90;
                const widthStr = maxDefRevByYear > 0 ? `${widthPercent}%` : "0%";
                
                return (
                  <div key={d.year} className="flex items-center relative group">
                    <span className="text-[9px] md:text-[11px] font-semibold text-[#333] w-[28px] md:w-[38px] bg-white pr-1 md:pr-2">
                      {d.year}
                    </span>
                    <div className="absolute left-[28px] md:left-[38px] right-0 border-b-[1.5px] border-dotted border-gray-300 top-1/2 -z-20"></div>
                    <div className="flex-1 flex items-center pl-[1px]">
                      {widthPercent > 2 && (
                        <div 
                          className="h-[14px] md:h-[20px] bg-[#be2222] transition-all duration-500 ease-out" 
                          style={{ width: widthStr }}
                        ></div>
                      )}
                      <div className="bg-[#e0e0e0] text-[#111] text-[8px] md:text-[10px] font-bold px-1 md:px-1.5 py-[1px] md:py-[2px] rounded ml-1 shadow-sm transition-all duration-500 ease-out">
                        {d.val}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        
        {/* Right Chart: Service Liability */}
        <div className="sm:pl-4 mt-2 sm:mt-0">
          <div className="text-[10px] md:text-[11px] font-bold text-[#111] mb-4 md:mb-6">
            Service Liability by Delivery Age Bucket
          </div>
          <div className="flex flex-col gap-4 md:gap-6 mt-4 md:mt-10">
            {data.liability.map((l) => {
              const widthStr = totalLiability > 0 ? `${(l.val / totalLiability) * 90}%` : "0%";
              
              return (
                <div key={l.label} className="flex items-center group">
                  <span className="text-[9px] md:text-[11px] font-semibold text-[#333] w-[60px] md:w-[75px] text-right pr-2 md:pr-3 leading-tight">
                    {l.label}
                  </span>
                  <div className="flex-1 flex items-center">
                    <div 
                      className="h-[24px] md:h-[38px] bg-[#be2222] transition-all duration-500 ease-out" 
                      style={{ width: widthStr }}
                    ></div>
                    <div className="bg-[#e0e0e0] text-[#111] text-[8px] md:text-[10px] font-bold px-1 md:px-1.5 py-[1px] md:py-[2px] rounded ml-1 shadow-sm transition-all duration-500 ease-out">
                      {l.val}K
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
      </div>
    </div>
  );
});