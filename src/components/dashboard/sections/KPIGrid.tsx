import React from "react";
import { DashboardData } from "@/types/dashboard";

interface KPIGridProps {
  kpis: DashboardData["kpis"];
}

export default function KPIGrid({ kpis }: KPIGridProps) {
  return (
    <div className="rounded-md border border-[#d6d6d6] bg-white p-6 md:p-3 shadow-sm flex flex-col items-center justify-center relative overflow-x-auto w-full">
      <div className="flex min-w-[300px] md:min-w-[700px] xl:w-full relative z-10 p-[2px]">
        <div className="flex flex-1 gap-[2px] w-full bg-white rounded-md">
          {/* Column 1 */}
          <div className="flex flex-col gap-[2px] w-[95px] md:w-[130px]">
            <div className="h-[100px] md:h-[140px] bg-[#9b855b] text-white flex flex-col items-center justify-center p-2 text-center">
              <span className="text-[11px] md:text-[14px] font-bold leading-snug tracking-wide">
                Current Year<br />Performance<br />Snapshot
              </span>
            </div>
            <div className="h-[55px] md:h-[70px] bg-[#f4f0e6] flex flex-col items-center justify-center p-2 text-center rounded-bl-[5px]">
              <span className="text-[20px] md:text-[26px] font-bold text-[#222] leading-none mb-1">{kpis.margin.val} %</span>
              <span className="text-[9px] md:text-[11px] text-[#555] font-semibold">{kpis.margin.label}</span>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-[2px] flex-1 mt-[30px] md:mt-[40px]">
            <div className="relative h-[55px] md:h-[70px] bg-[#f4f0e6] flex flex-col items-center justify-center p-2 text-center">
              <div className={"absolute -top-[20px] md:-top-[25px] left-1/2 -translate-x-1/2 bg-white rounded-t border border-[#e2e2e2] px-2 md:px-3 py-[1px] md:py-[2px] text-[10px] md:text-[13px] font-extrabold " + (Number(kpis.col1.top.percent) < 0 ? "text-red-600" : "text-[#297037]") + " z-20 whitespace-nowrap"}>
                {kpis.col1.top.percent} %
              </div>
              <span className="text-[18px] md:text-[28px] font-bold text-[#222] leading-none mb-1 mt-1 md:mt-2">{kpis.col1.top.val}K</span>
              <span className="text-[9px] md:text-[11px] text-[#555] font-semibold">{kpis.col1.top.title}</span>
            </div>
            <div className="relative h-[55px] md:h-[70px] bg-[#f4f0e6] flex flex-col items-center justify-center p-2 text-center">
              <span className="text-[18px] md:text-[28px] font-bold text-[#222] leading-none mb-1">{kpis.col1.bot.val}K</span>
              <span className="text-[9px] md:text-[11px] text-[#555] font-semibold mb-1">{kpis.col1.bot.title}</span>
              <div className={"absolute -bottom-[20px] md:-bottom-[25px] left-1/2 -translate-x-1/2 bg-white rounded-b border border-[#e2e2e2] px-2 md:px-3 py-[1px] md:py-[2px] text-[10px] md:text-[13px] font-extrabold " + (Number(kpis.col1.bot.percent) < 0 ? "text-red-600" : "text-[#297037]") + " z-20 whitespace-nowrap"}>
                {kpis.col1.bot.percent} %
              </div>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-[2px] flex-1 mt-[30px] md:mt-[40px]">
            <div className="relative h-[55px] md:h-[70px] bg-[#295c55] flex flex-col items-center justify-center p-2 text-center">
              <div className={"absolute -top-[20px] md:-top-[26px] left-1/2 -translate-x-1/2 bg-white rounded-t border border-[#e2e2e2] px-2 md:px-3 py-[1px] md:py-[2px] text-[10px] md:text-[13px] font-extrabold " + (Number(kpis.col2.top.percent) < 0 ? "text-red-600" : "text-[#297037]") + " z-20 whitespace-nowrap"}>
                {kpis.col2.top.percent} %
              </div>
              <span className="text-[18px] md:text-[28px] font-bold text-white leading-none mb-1 mt-1 md:mt-2">{kpis.col2.top.val}K</span>
              <span className="text-[9px] md:text-[11px] text-gray-200 font-medium tracking-wide">{kpis.col2.top.title}</span>
            </div>
            <div className="h-[55px] md:h-[70px] bg-[#295c55] flex flex-col items-center justify-center p-2 text-center">
              <span className="text-[18px] md:text-[28px] font-bold text-white leading-none mb-1">{kpis.col2.bot.val}K</span>
              <span className="text-[9px] md:text-[11px] text-gray-200 font-medium tracking-wide">{kpis.col2.bot.title}</span>
            </div>
          </div>

          {/* Column 4 */}
          <div className="flex flex-col gap-[2px] flex-1 mt-[30px] md:mt-[40px]">
            <div className="relative h-[55px] md:h-[70px] bg-[#f4f0e6] flex flex-col items-center justify-center p-2 text-center rounded-tr-[5px]">
              <div className={"absolute -top-[20px] md:-top-[26px] left-1/2 -translate-x-1/2 bg-white rounded-t border border-[#e2e2e2] px-2 md:px-3 py-[1px] md:py-[2px] text-[10px] md:text-[13px] font-extrabold " + (Number(kpis.col3.top.percent) < 0 ? "text-red-600" : "text-[#297037]") + " z-20 whitespace-nowrap"}>
                {kpis.col3.top.percent} %
              </div>
              <span className="text-[18px] md:text-[28px] font-bold text-[#222] leading-none mb-1 mt-1 md:mt-2">{kpis.col3.top.val}</span>
              <span className="text-[9px] md:text-[11px] text-[#555] font-semibold">{kpis.col3.top.title}</span>
            </div>
            <div className="relative h-[55px] md:h-[70px] bg-[#f4f0e6] flex flex-col items-center justify-center p-2 text-center rounded-br-[5px]">
              <span className="text-[18px] md:text-[28px] font-bold text-[#222] leading-none mb-1">{kpis.col3.bot.val}</span>
              <span className="text-[9px] md:text-[11px] text-[#555] font-semibold mb-1">{kpis.col3.bot.title}</span>
              <div className={"absolute -bottom-[20px] md:-bottom-[25px] left-1/2 -translate-x-1/2 bg-white rounded-b border border-[#e2e2e2] px-2 md:px-3 py-[1px] md:py-[2px] text-[10px] md:text-[13px] font-extrabold z-20 whitespace-nowrap " + (Number(kpis.col3.bot.percent) < 0 ? "text-red-600" : "text-[#297037]")}>
                {kpis.col3.bot.percent} %
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}