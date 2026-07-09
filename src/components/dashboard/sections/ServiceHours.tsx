import React, { useMemo } from "react";
import { DashboardData } from "@/types/dashboard";

interface ServiceHoursProps {
  data: DashboardData["serviceHours"];
}

export default React.memo(function ServiceHours({ data }: ServiceHoursProps) {
  const donutDashArray = 263.89;
  
  // Dynamically calculate where the stroke should stop based on the percentage
  const donutDashOffset = useMemo(() => {
    // Safety check just in case data is temporarily undefined during a fetch
    const percent = data?.ozeesalonPercent || 0;
    return (donutDashArray * (100 - percent)) / 100;
  }, [data]);

  const formatNum = (num: number) => num.toLocaleString();

  return (
    <div className="xl:col-span-4 rounded-lg border border-[#e2e2e2] bg-white shadow-sm p-4 flex flex-col relative w-full h-full transition-all duration-300">
      <h3 className="text-[14px] font-bold text-[#333] text-center mb-6">
        Total Service Hours Booked
      </h3>
      <div className="relative flex justify-center items-center w-full mb-2">
        
        <div className="absolute left-0 top-[22%] text-[11px] font-medium text-[#777]">
          Other {data?.otherPercent || 0}%
        </div>
        <div className="absolute right-0 bottom-[5%] text-[11px] font-medium text-[#777]">
          Ozeesalon {data?.ozeesalonPercent || 0}%
        </div>
        
        <div className="relative w-[155px] h-[155px] flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-[200deg]" viewBox="0 0 100 100">
            {/* Background Track Circle */}
            <circle cx="50" cy="50" r="42" fill="transparent" stroke="#d5d8dc" strokeWidth="12" />
            
            {/* Dynamic Foreground Circle */}
            <circle 
              cx="50" 
              cy="50" 
              r="42" 
              fill="transparent" 
              stroke="#295c55" 
              strokeWidth="12" 
              strokeDasharray={donutDashArray} 
              strokeDashoffset={donutDashOffset} 
              strokeLinecap="butt" 
              className="transition-all duration-1000 ease-out" // Added smooth animation here
            />
          </svg>
          
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-[28px] font-extrabold text-[#333] leading-none mb-1.5">
              {formatNum(data?.total || 0)}
            </span>
            <span className="text-[10px] text-[#888] font-medium tracking-wide">
              Service Hours (Total)
            </span>
            <span className="text-[13px] font-bold text-[#297037] mt-1.5">
              {data?.percentGrowth || 0} %
            </span>
          </div>
        </div>
      </div>
      
      <div className="w-full h-[1px] bg-[#e5e7eb] my-3"></div>
      
      <div className="mt-auto w-full flex justify-between items-end pb-1 px-1">
        <span className="text-[24px] font-extrabold text-[#333] leading-none">
          {formatNum(data?.delivered24h || 0)}
        </span>
        <span className="text-[11px] text-[#888] text-right leading-tight font-medium">
          Delivered or scheduled<br />within the next 24 hours
        </span>
      </div>
    </div>
  );
});