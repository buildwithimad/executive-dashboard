import React, { useState, useMemo, useCallback } from "react";
import { DashboardData } from "@/types/dashboard";

interface RevenueTrendProps {
  data: DashboardData["trends"];
}

export default React.memo(function RevenueTrend({ data }: RevenueTrendProps) {
  // --- Calendar Date State (Auto-initialize to data boundaries) ---
  const [startDate, setStartDate] = useState<string>(data.data[0]?.date || "");
  const [endDate, setEndDate] = useState<string>(data.data[data.data.length - 1]?.date || "");
  
  const [hiddenMetrics, setHiddenMetrics] = useState<Set<string>>(new Set());
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  // --- Utility Formatting ---
  const formatValue = useCallback((value: number, format: string) => {
    if (format === "shortCurrency") return `${value.toFixed(1)}M`;
    if (format === "percentage") return `${value.toFixed(0)} %`;
    if (format === "currency") return `$${value.toLocaleString()}`;
    return value.toLocaleString();
  }, []);

  // --- Dynamic Calendar Filtering Logic ---
  const filteredData = useMemo(() => {
    if (!startDate && !endDate) return data.data;
    
    // Parse the selected dates into timestamps for easy comparison
    const sTime = startDate ? new Date(startDate).getTime() : -Infinity;
    const eTime = endDate ? new Date(endDate).getTime() : Infinity;

    return data.data.filter((d) => {
      if (!d.date) return true; // Fallback if data is missing date string
      const dTime = new Date(d.date).getTime();
      return dTime >= sTime && dTime <= eTime;
    });
  }, [data.data, startDate, endDate]);

  // --- Metric Separators ---
  const visibleBarMetrics = useMemo(() => 
    data.metrics.filter(m => m.type === "bar" && !hiddenMetrics.has(m.id)), 
  [data.metrics, hiddenMetrics]);

  const visibleLineMetrics = useMemo(() => 
    data.metrics.filter(m => m.type === "line" && !hiddenMetrics.has(m.id)), 
  [data.metrics, hiddenMetrics]);

  // --- Dynamic Axis Scaling ---
  const maxBarValue = useMemo(() => {
    if (!visibleBarMetrics.length || !filteredData.length) return 1;
    const max = Math.max(...filteredData.flatMap(d => visibleBarMetrics.map(m => Number(d[m.id]) || 0)));
    return max > 0 ? max / 0.8 : 1; 
  }, [filteredData, visibleBarMetrics]);

  const maxLineValue = useMemo(() => {
    if (!visibleLineMetrics.length || !filteredData.length) return 1;
    const max = Math.max(...filteredData.flatMap(d => visibleLineMetrics.map(m => Number(d[m.id]) || 0)));
    return max > 0 ? max / 0.8 : 1;
  }, [filteredData, visibleLineMetrics]);

  // --- Dynamic Grid Ticks ---
  const barTicks = useMemo(() => [maxBarValue, maxBarValue / 2, 0], [maxBarValue]);
  const lineTicks = useMemo(() => [maxLineValue, maxLineValue / 2, 0], [maxLineValue]);
  const verticalGridSpacings = [25, 50, 75];

  // --- Legend Interactions ---
  const toggleMetric = useCallback((metricId: string) => {
    setHiddenMetrics(prev => {
      const next = new Set(prev);
      if (next.has(metricId)) next.delete(metricId);
      else next.add(metricId);
      return next;
    });
  }, []);

  return (
    <div className="rounded-lg border border-[#e2e2e2] bg-white p-3 md:p-4 mb-10 md:mb-4 relative flex flex-col h-[320px] md:h-[280px] transition-all duration-300">
      
      {/* Header & Controls Container */}
      <div className="flex flex-col md:flex-row justify-between items-start mb-6 md:mb-4 relative z-20">
        <div>
          <h3 className="text-[12px] md:text-[13px] font-bold text-[#333] tracking-wide">{data.title}</h3>
          
          {/* Dynamic Interactive Legend */}
          <div className="flex flex-wrap items-center gap-3 md:gap-4 mt-2 md:mt-2.5 text-[10px] md:text-[11px] text-[#666] font-semibold">
            {data.metrics.map(m => (
              <label key={m.id} className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
                <input
                  type="checkbox"
                  checked={!hiddenMetrics.has(m.id)}
                  onChange={() => toggleMetric(m.id)}
                  className="w-2.5 h-2.5 md:w-3 md:h-3 accent-[#555] cursor-pointer"
                />
                <span className="flex items-center gap-1 md:gap-1.5">
                  <div
                    className={`w-[9px] h-[9px] md:w-[11px] md:h-[11px] rounded-full ${m.type === 'bar' ? 'border-[2px]' : ''}`}
                    style={{
                      borderColor: m.type === 'bar' ? m.color : 'transparent',
                      backgroundColor: m.type === 'line' ? m.color : 'white'
                    }}
                  ></div>
                  {m.label}
                </span>
              </label>
            ))}
          </div>
        </div>
        
        {/* Real Calendar Date Range Filter */}
        <div className="flex gap-2 items-center w-full justify-center md:justify-start md:w-auto mt-4 md:mt-0 md:absolute md:left-1/2 md:-translate-x-1/2 md:top-0">
          <div className="relative border border-[#e2e2e2] bg-white rounded-[4px] text-[10px] md:text-[11px] text-[#555] font-medium shadow-sm hover:bg-gray-50 transition-colors">
            <input 
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="appearance-none bg-transparent outline-none w-full h-full px-2 py-1 cursor-pointer"
            />
          </div>
          <span className="text-[10px] md:text-[11px] text-[#888] font-bold">-</span>
          <div className="relative border border-[#e2e2e2] bg-white rounded-[4px] text-[10px] md:text-[11px] text-[#555] font-medium shadow-sm hover:bg-gray-50 transition-colors">
            <input 
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="appearance-none bg-transparent outline-none w-full h-full px-2 py-1 cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Chart Engine Area */}
      <div 
        className="relative w-[75%] sm:w-[80%] md:w-[88%] mx-auto h-[120px] mt-4 md:mt-2"
        onMouseLeave={() => setHoverIndex(null)}
      >
        <div className={`absolute left-[-25px] md:left-[-35px] top-0 bottom-0 flex flex-col justify-between text-[8px] md:text-[10px] font-semibold text-[#888] py-0 text-right pr-1 md:pr-2 transition-opacity duration-300 ${visibleBarMetrics.length === 0 ? 'opacity-0' : 'opacity-100'}`}>
          {barTicks.map((tick, i) => <span key={i}>{formatValue(tick, visibleBarMetrics[0]?.format || 'number')}</span>)}
        </div>
        
        <div className={`absolute right-[-28px] md:right-[-40px] top-0 bottom-0 flex flex-col justify-between text-[8px] md:text-[10px] font-semibold text-[#888] py-0 pl-1 md:pl-2 transition-opacity duration-300 ${visibleLineMetrics.length === 0 ? 'opacity-0' : 'opacity-100'}`}>
          {lineTicks.map((tick, i) => <span key={i}>{formatValue(tick, visibleLineMetrics[0]?.format || 'number')}</span>)}
        </div>
        
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
          <div className="w-full border-b border-dotted border-[#c4c4c4]"></div>
          <div className="w-full border-b border-dotted border-[#c4c4c4]"></div>
          <div className="w-full border-b border-dotted border-[#c4c4c4]"></div>
        </div>
        
        {verticalGridSpacings.map(pos => (
          <div key={pos} className="absolute top-[10px] bottom-[-45px] border-l border-dotted border-[#c4c4c4] pointer-events-none" style={{ left: `${pos}%` }}></div>
        ))}

        <div className="absolute inset-0 flex justify-around items-end">
          {filteredData.map((dPoint, i) => {
            const barContainerWidth = `${(100 / filteredData.length) * 0.75}%`;

            return (
              <div 
                key={dPoint.date || i} 
                onMouseEnter={() => setHoverIndex(i)}
                className="flex flex-col items-center h-full justify-end relative z-10 cursor-crosshair group"
                style={{ width: barContainerWidth, minWidth: "15px" }}
              >
                {hoverIndex === i && (
                  <div className="absolute bottom-full mb-8 z-50 bg-white border border-gray-200 shadow-lg rounded-md p-2.5 min-w-[130px] animate-in fade-in zoom-in-95 duration-200 pointer-events-none">
                    <div className="font-bold text-[#333] text-[11px] border-b pb-1 mb-1.5 flex flex-col leading-tight">
                      <span>{dPoint.name} {dPoint.year && dPoint.year}</span>
                      {dPoint.quarter && <span className="text-[#888] text-[9px]">{dPoint.quarter}</span>}
                    </div>
                    <div className="flex flex-col gap-1">
                      {data.metrics.filter(m => !hiddenMetrics.has(m.id)).map(m => (
                        <div key={m.id} className="flex justify-between items-center text-[10px] gap-3">
                          <span className="flex items-center gap-1.5 text-[#555] font-medium">
                            <span className="w-2 h-2 rounded-full" style={{backgroundColor: m.color}}></span>
                            {m.label}
                          </span>
                          <span className="font-bold text-[#111]">
                            {formatValue(Number(dPoint[m.id]) || 0, m.format)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex items-end justify-center w-full h-full gap-[2px]">
                  {visibleBarMetrics.map(m => {
                    const val = Number(dPoint[m.id]) || 0;
                    const hStr = `${(val / maxBarValue) * 100}%`;
                    return (
                      <div key={m.id} className="relative w-full border bg-white flex flex-col justify-end items-center transition-all duration-500 ease-out" style={{ height: hStr, borderColor: m.color }}>
                        {m.id === visibleBarMetrics[0]?.id && (
                          <div className="text-[7px] md:text-[9px] font-semibold text-[#777] absolute top-[-14px] md:top-[-18px]">
                            {formatValue(val, m.format)}
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
                
                <div className="absolute top-[100%] mt-1 md:mt-2 flex flex-col items-center w-[30px] sm:w-[40px] md:w-[50px] group-hover:font-bold transition-all">
                  <span className="hidden md:block text-[10px] font-medium text-[#555]">{dPoint.name}</span>
                  <span className="block md:hidden text-[8px] sm:text-[9px] font-medium text-[#555]">{dPoint.name.substring(0, 3)}</span>
                  {dPoint.quarter && <span className="text-[8px] md:text-[10px] font-medium text-[#888] mt-[2px]">{dPoint.quarter}</span>}
                  {dPoint.year && <span className="text-[8px] md:text-[10px] font-medium text-[#a3a3a3] mt-[2px]">{dPoint.year}</span>}
                </div>
              </div>
            );
          })}
        </div>
        
        <svg className="absolute inset-0 h-full w-full pointer-events-none z-20 overflow-visible" viewBox="0 0 1000 100" preserveAspectRatio="none">
          {visibleLineMetrics.map(m => {
            const N = filteredData.length;
            if (N === 0) return null;
            const spacing = 1000 / N;
            const startOffset = spacing / 2;
            const points = filteredData.map((d, i) => {
              const val = Number(d[m.id]) || 0;
              const y = 100 - ((val / maxLineValue) * 100);
              return `${startOffset + i * spacing},${y}`;
            }).join(" ");

            return (
              <polyline 
                key={m.id}
                points={points} 
                fill="none" 
                stroke={m.color} 
                strokeWidth="3.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                className="transition-all duration-500 ease-out"
              />
            )
          })}
        </svg>
      </div>
    </div>
  );
});