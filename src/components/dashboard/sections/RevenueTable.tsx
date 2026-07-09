import React from "react";
import { ProductPerformance } from "@/types/dashboard";

interface RevenueTableProps {
  products: ProductPerformance[];
  stats: {
    customers: number;
    orders: number;
    sales: number;
    avgRev: string;
    avgMargin: string;
    maxOrders: number;
  };
}

export default function RevenueTable({ products, stats }: RevenueTableProps) {
  const heatColors = ['bg-[#a79b7d]', 'bg-[#beb297]', 'bg-[#d0c7af]', 'bg-[#e1dac8]', 'bg-[#f1ecd9]'];

  return (
    <div className="flex-1 overflow-hidden">
      <table className="w-full text-left text-[11px] border-collapse border border-[#a3a3a3]">
        <thead>
          <tr className="bg-[#eae4d4] text-[#111]">
            <th className="p-1 pl-2 border border-[#a3a3a3] font-medium w-[28%] align-top">Product title (EN)</th>
            <th className="p-1 border border-[#a3a3a3] font-medium w-[12%] align-top">No.<br />Customers</th>
            <th className="p-1 border border-[#a3a3a3] font-medium w-[14%] align-top">Orders<br />(Invoices)</th>
            <th className="p-1 pl-2 border border-[#a3a3a3] font-medium w-[14%] align-top">
              Net Sales
              <div className="mt-1 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-[#111] block"></div>
            </th>
            <th className="p-1 border border-[#a3a3a3] font-medium w-[16%] align-top">Net_Revenue<br />(Ozeesalon) %</th>
            <th className="p-1 border border-[#a3a3a3] font-medium w-[12%] align-top">Gross<br />Margin</th>
          </tr>
        </thead>
        <tbody>
          {products?.map((p, i) => {
            // Calculate width dynamically against the largest current value
            const barWidth = stats.maxOrders > 0 ? `${(p.orders / stats.maxOrders) * 100}%` : "0%";
            
            return (
              // Using p.name instead of index prevents instant snapping if array order changes
              <tr key={p.name} className="bg-white hover:bg-gray-50 transition-colors">
                <td className="p-1 pl-2 border border-[#a3a3a3] text-[#222] truncate">{p.name}</td>
                <td className="p-1 border-y border-[#a3a3a3] border-r-[1.5px] border-r-black border-dotted text-right pr-2 text-[#222]">
                  {p.customers}
                </td>
                <td className="p-0 border border-[#a3a3a3] relative h-[22px]">
                  {/* CSS transition added here to make the bar animate smoothly */}
                  <div 
                    className="absolute left-0 top-[1px] bottom-[1px] bg-[#a79b7d] transition-all duration-500 ease-out" 
                    style={{ width: barWidth }}
                  ></div>
                  <div className="relative z-10 text-right pr-2 text-[#111] font-medium flex items-center justify-end h-full transition-all duration-300">
                    {p.orders}
                  </div>
                </td>
                <td className={`p-1 border border-[#a3a3a3] text-right pr-2 font-medium text-[#111] transition-colors duration-300 ${heatColors[i % heatColors.length]}`}>
                  {p.sales}K
                </td>
                <td className="p-1 border border-[#a3a3a3] text-right pr-2 text-[#222]">{p.revPercent} %</td>
                <td className="p-1 border border-[#a3a3a3] text-right pr-2 text-[#222]">{p.marginPercent.toFixed(1)} %</td>
              </tr>
            );
          })}
          <tr className="bg-[#eae4d4] font-bold text-[#111]">
            <td className="p-1 pl-2 border border-[#a3a3a3]">Total</td>
            <td className="p-1 border border-[#a3a3a3] text-right pr-2">{stats.customers}</td>
            <td className="p-1 border border-[#a3a3a3] text-right pr-2">{stats.orders}</td>
            <td className="p-1 border border-[#a3a3a3] text-right pr-2">{stats.sales}K</td>
            <td className="p-1 border border-[#a3a3a3] text-right pr-2">{stats.avgRev} %</td>
            <td className="p-1 border border-[#a3a3a3] text-right pr-2">{stats.avgMargin} %</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}