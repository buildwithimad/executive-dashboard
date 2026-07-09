import React, { useMemo } from "react";
import { DashboardData } from "@/types/dashboard";

interface CustomerBaseProps {
  data: DashboardData["customerBase"];
}

export default React.memo(function CustomerBase({ data }: CustomerBaseProps) {
  const maxCustomerBase = useMemo(() => {
    if (!data?.length) return 1;
    const highest = Math.max(...data.map((c) => c.all));
    return highest > 0 ? highest / 0.85 : 1;
  }, [data]);

  return (
    <div className="xl:col-span-6 rounded-lg border border-[#e2e2e2] bg-white p-4 relative flex flex-col w-full h-[312px] xl:h-full transition-all duration-300">
      <h3 className="text-[14px] font-bold text-center text-[#333] mb-2 tracking-wide">Customer Base Evolution Last 5 Years</h3>
      <div className="flex items-center gap-4 text-[11px] font-medium text-[#666] mb-3">
        <span className="flex items-center gap-1.5"><div className="w-[10px] h-[10px] rounded-full bg-[#6a6a6a]"></div> All Customers</span>
        <span className="flex items-center gap-1.5"><div className="w-[10px] h-[10px] rounded-full bg-[#e6d8c3]"></div> New Customers</span>
      </div>
      <div className="flex-1 relative w-full flex mt-2">
        <div className="flex flex-col justify-between w-[35px] text-[11px] font-semibold text-[#666] py-[6px] z-10 shrink-0">
          {data.map((c) => <span key={c.year}>{c.year}</span>)}
        </div>
        <div className="flex-1 relative flex flex-col">
          <div className="absolute top-0 bottom-[18px] left-[0%] border-l border-dotted border-[#d1d1d1]"></div>
          <div className="absolute top-0 bottom-[18px] left-[50%] border-l border-dotted border-[#d1d1d1]"></div>
          <div className="absolute bottom-[-5px] left-[-4px] text-[10px] text-[#888] font-medium">0K</div>
          <div className="absolute bottom-[-5px] left-[50%] -translate-x-1/2 text-[10px] text-[#888] font-medium">20K</div>
          <div className="absolute inset-0 bottom-[20px] flex flex-col justify-between py-1">
            {data.map((row) => {
              // Calculate width dynamically against the max scaling calculation
              const allW = maxCustomerBase > 0 ? `${(row.all / maxCustomerBase) * 100}%` : "0%";
              const newW = maxCustomerBase > 0 ? `${(row.newC / maxCustomerBase) * 100}%` : "0%";
              
              return (
                // Use row.year as key for stable tracking by React during re-renders
                <div key={row.year} className="flex flex-col justify-center gap-[1px] relative w-full group">
                  <div 
                    className="h-[10px] bg-[#6a6a6a] relative flex items-center transition-all duration-500 ease-out" 
                    style={{ width: allW }}
                  >
                    <span className="absolute left-[100%] pl-1.5 text-[10px] text-[#777] font-medium leading-none whitespace-nowrap">
                      {row.all}
                    </span>
                  </div>
                  <div 
                    className="h-[10px] bg-[#e6d8c3] relative flex items-center mt-[1px] transition-all duration-500 ease-out" 
                    style={{ width: newW }}
                  >
                    <span className="absolute left-[100%] pl-1.5 text-[10px] text-[#777] font-medium leading-none whitespace-nowrap">
                      {row.newC}
                    </span>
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