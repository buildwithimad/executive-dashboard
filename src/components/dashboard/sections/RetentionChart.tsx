import React from "react";
import { DashboardData } from "@/types/dashboard";

interface RetentionChartProps {
  retention: DashboardData["retention"];
}

export default function RetentionChart({ retention }: RetentionChartProps) {
  return (
    <div className="relative h-[90px] w-full flex px-[5%]">
      {/* Y Axis */}
      <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[10px] font-semibold text-[#888] pb-4">
        <span>100%</span><span className="pr-1">50%</span><span className="pr-2">0%</span>
      </div>

      {/* Gridlines */}
      <div className="absolute left-[30px] right-0 top-[6px] border-t border-dotted border-[#d1d1d1]"></div>
      <div className="absolute left-[30px] right-0 top-1/2 -translate-y-1/2 border-t border-dotted border-[#d1d1d1]"></div>
      <div className="absolute left-[30px] right-0 bottom-[20px] border-t border-dotted border-[#d1d1d1]"></div>

      {/* Bars Container */}
      <div className="flex-1 flex justify-around items-end h-[calc(100%-20px)] relative z-10 pl-4">
        
        {/* 2025 Stacked Bar */}
        <div className="w-[60px] h-full flex flex-col justify-end relative">
          <div 
            className="w-full bg-[#8c7b55] flex items-center justify-center text-white text-[10px] font-medium transition-all duration-500 ease-out overflow-hidden" 
            style={{ height: `${retention.y25.repeat}%` }}
          >
            {retention.y25.repeat > 5 && `${retention.y25.repeat.toFixed(1)}%`}
          </div>
          <div 
            className="w-full bg-[#415e5a] flex items-center justify-center text-white text-[10px] font-medium transition-all duration-500 ease-out overflow-hidden" 
            style={{ height: `${retention.y25.single}%` }}
          >
            {retention.y25.single > 5 && `${retention.y25.single.toFixed(1)}%`}
          </div>
          <span className="absolute -bottom-[18px] left-1/2 -translate-x-1/2 text-[10px] text-[#666] font-semibold">
            2025
          </span>
        </div>

        {/* 2026 Stacked Bar */}
        <div className="w-[60px] h-full flex flex-col justify-end relative">
          <div 
            className="w-full bg-[#8c7b55] flex items-center justify-center text-white text-[10px] font-medium transition-all duration-500 ease-out overflow-hidden" 
            style={{ height: `${retention.y26.repeat}%` }}
          >
            {retention.y26.repeat > 5 && `${retention.y26.repeat.toFixed(1)}%`}
          </div>
          <div 
            className="w-full bg-[#415e5a] flex items-center justify-center text-white text-[10px] font-medium transition-all duration-500 ease-out overflow-hidden" 
            style={{ height: `${retention.y26.single}%` }}
          >
            {retention.y26.single > 5 && `${retention.y26.single.toFixed(1)}%`}
          </div>
          <span className="absolute -bottom-[18px] left-1/2 -translate-x-1/2 text-[10px] text-[#666] font-semibold">
            2026
          </span>
        </div>

      </div>
    </div>
  );
}