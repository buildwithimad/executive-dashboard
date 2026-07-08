"use client";

import React, { useMemo } from "react";
import { Target, Activity, BarChart2, Gauge } from "lucide-react";

// ==========================================
// TYPES & INTERFACES
// ==========================================
export interface KpiMetric {
  title: string;
  val: number;
  percent?: number;
}

export interface ProductPerformance {
  name: string;
  customers: number;
  orders: number;
  sales: number;
  revPercent: number;
  marginPercent: number;
}

export interface DeferredRevYear {
  year: number;
  val: number;
}

export interface DeferredRevLiability {
  label: string;
  val: number;
}

export interface TrendMonth {
  name: string;
  quarter: string;
  year: string;
  sales: number;
  discount: number;
}

export interface ProductMixData {
  slug: string;
  y25: number;
  y26: number;
}

export interface CustomerBaseData {
  year: number;
  all: number;
  newC: number;
}

export interface OrderBucket {
  label: string;
  val: number;
}

export interface DashboardData {
  global: {
    currency: string;
    currentYear: number;
  };
  kpis: {
    margin: { val: number; label: string };
    col1: { top: KpiMetric; bot: KpiMetric };
    col2: { top: KpiMetric; bot: KpiMetric };
    col3: { top: KpiMetric; bot: KpiMetric };
  };
  targetRevenue: {
    target: number;
    ytd: number;
    gapVsPlanVal: number;
    gapVsPlanPercent: number;
  };
  revenueConcentration: {
    top5OrdersShare: number;
    top5SalesShare: number;
    products: ProductPerformance[];
  };
  serviceHours: {
    otherPercent: number;
    ozeesalonPercent: number;
    total: number;
    percentGrowth: number;
    delivered24h: number;
  };
  deferredRevenue: {
    totalDeferred: number;
    ozeesalon: number;
    byYear: DeferredRevYear[];
    liability: DeferredRevLiability[];
  };
  trends: {
    months: TrendMonth[];
  };
  productMix: ProductMixData[];
  customerBase: CustomerBaseData[];
  retention: {
    y25: { repeat: number; single: number };
    y26: { repeat: number; single: number };
  };
  orderBuckets: OrderBucket[];
}

// ==========================================
// JSON DATA
// ==========================================
const dashboardData: DashboardData = {
  global: {
    currency: "ر.س.",
    currentYear: 2026,
  },
  kpis: {
    margin: { val: 87.7, label: "Gross Margin" },
    col1: {
      top: { title: "Gross Sales (M)", val: 719.5, percent: 3.79 },
      bot: { title: "Net Revenue", val: 630.65, percent: 4.2 },
    },
    col2: {
      top: { title: "Net Revenue (Ozeesalon)", val: 561.62, percent: 5.38 },
      bot: { title: "Net Revenue (Delivered)", val: 596.7 },
    },
    col3: {
      top: { title: "Avg Net per Order", val: 297.05, percent: 4.94 },
      bot: { title: "Net Sales/Service H.", val: 176.18, percent: -1.78 },
    },
  },
  targetRevenue: {
    target: 44000000,
    ytd: 1326,
    gapVsPlanVal: -695,
    gapVsPlanPercent: -52,
  },
  revenueConcentration: {
    top5OrdersShare: 40,
    top5SalesShare: 35,
    products: [
      { name: "classic-manicure-and-pedicure", customers: 261, orders: 271, sales: 61, revPercent: 97, marginPercent: 85.0 },
      { name: "hot-stone-massage", customers: 209, orders: 223, sales: 48, revPercent: 98, marginPercent: 89.3 },
      { name: "ozee-signature-massage", customers: 173, orders: 179, sales: 43, revPercent: 100, marginPercent: 84.7 },
      { name: "relaxation-massage", customers: 162, orders: 167, sales: 37, revPercent: 96, marginPercent: 88.4 },
      { name: "ozee-signature-massage-offer", customers: 31, orders: 31, sales: 32, revPercent: 100, marginPercent: 100.0 },
    ],
  },
  serviceHours: {
    otherPercent: 5,
    ozeesalonPercent: 95,
    total: 3413,
    percentGrowth: 3.9,
    delivered24h: 2331,
  },
  deferredRevenue: {
    totalDeferred: 799.79,
    ozeesalon: 772.25,
    byYear: [
      { year: 2026, val: 91 },
      { year: 2025, val: 3275 },
      { year: 2024, val: 2442 },
      { year: 2023, val: 1222 },
      { year: 2022, val: 103 },
    ],
    liability: [
      { label: "3-12 months", val: 694 },
      { label: "≥ 12 months", val: 106 },
    ],
  },
  trends: {
    months: [
      { name: "April", quarter: "", year: "", sales: 1.4, discount: 15 },
      { name: "May", quarter: "Qtr 2", year: "", sales: 2.1, discount: 18 },
      { name: "June", quarter: "", year: "", sales: 2.4, discount: 14 },
      { name: "July", quarter: "", year: "", sales: 2.0, discount: 20 },
      { name: "August", quarter: "Qtr 3", year: "2025", sales: 2.1, discount: 30 },
      { name: "September", quarter: "", year: "", sales: 2.4, discount: 55 },
      { name: "October", quarter: "", year: "", sales: 2.4, discount: 60 },
      { name: "November", quarter: "Qtr 4", year: "", sales: 2.2, discount: 45 },
      { name: "December", quarter: "", year: "", sales: 1.9, discount: 24 },
      { name: "January", quarter: "Qtr 1", year: "2026", sales: 0.6, discount: 22 },
    ],
  },
  productMix: [
    { slug: "classic-manicure-and-pedicure", y25: 1839, y26: 61 },
    { slug: "relaxation-massage", y25: 1471, y26: 37 },
    { slug: "ozee-signature-massage", y25: 1259, y26: 43 },
    { slug: "hot-stone-massage", y25: 989, y26: 48 },
    { slug: "deep-tissue-massage", y25: 905, y26: 28 },
    { slug: "signature-ozee-manicure-pedicure", y25: 693, y26: 27 },
    { slug: "blow-dry", y25: 640, y26: 26 },
  ],
  customerBase: [
    { year: 2026, all: 1852, newC: 458 },
    { year: 2025, all: 33323, newC: 23322 },
    { year: 2024, all: 18802, newC: 13982 },
    { year: 2023, all: 9499, newC: 7226 },
    { year: 2022, all: 5450, newC: 5450 },
  ],
  retention: {
    y25: { repeat: 57.76, single: 42.24 },
    y26: { repeat: 88.07, single: 11.93 },
  },
  orderBuckets: [
    { label: "1 order", val: 16673 },
    { label: "2 orders", val: 5259 },
    { label: "3-5 orders", val: 4692 },
    { label: "6-10 orders", val: 1633 },
    { label: ">10 orders", val: 707 },
  ],
};

// ==========================================
// COMPONENT
// ==========================================
export default function DashboardLayout() {
  // --- Memos & Dynamic Calculations ---

  // Revenue Concentration Totals & Max Values
  const revConcStats = useMemo(() => {
    let customers = 0;
    let orders = 0;
    let sales = 0;
    let revSum = 0;
    let marginSum = 0;
    let maxOrders = 0;

    dashboardData.revenueConcentration.products.forEach((p) => {
      customers += p.customers;
      orders += p.orders;
      sales += p.sales;
      revSum += p.sales * p.revPercent;
      marginSum += p.sales * p.marginPercent;
      if (p.orders > maxOrders) maxOrders = p.orders;
    });

    return {
      customers,
      orders,
      sales,
      avgRev: sales > 0 ? (revSum / sales).toFixed(1) : 0,
      avgMargin: sales > 0 ? (marginSum / sales).toFixed(1) : 0,
      maxOrders,
    };
  }, []);

  // Heatmap scale for Sales (5 colors, highest gets first)
  const heatColors = ['bg-[#a79b7d]', 'bg-[#beb297]', 'bg-[#d0c7af]', 'bg-[#e1dac8]', 'bg-[#f1ecd9]'];

  // Service Hours SVG Math
  const donutDashArray = 263.89; // 2 * PI * 42
  const donutDashOffset = useMemo(() => {
    return (donutDashArray * (100 - dashboardData.serviceHours.ozeesalonPercent)) / 100;
  }, []);

  // Deferred Revenue Max Values
  const maxDefRevByYear = useMemo(() => {
    return Math.max(...dashboardData.deferredRevenue.byYear.map((d) => d.val));
  }, []);

  const totalLiability = useMemo(() => {
    return dashboardData.deferredRevenue.liability.reduce((sum, d) => sum + d.val, 0);
  }, []);

  // Trends Math
  const trendMaxSales = useMemo(() => {
    // Calculate max sales to dynamically set height based on 80% highest bar constraint
    return Math.max(...dashboardData.trends.months.map((m) => m.sales)) / 0.8;
  }, []);

  const trendPolylinePoints = useMemo(() => {
    // scale: y = 100 - discount, x spreads evenly across 1000 viewbox (10 points -> spacing 100, starting at 50)
    return dashboardData.trends.months
      .map((m, i) => `${50 + i * 100},${100 - m.discount}`)
      .join(" ");
  }, []);

  // Product Mix Totals & Max
  const productMixStats = useMemo(() => {
    let max25 = 0;
    let sum25 = 0;
    let sum26 = 0;
    let sumTotal = 0;

    dashboardData.productMix.forEach((p) => {
      if (p.y25 > max25) max25 = p.y25;
      sum25 += p.y25;
      sum26 += p.y26;
      sumTotal += p.y25 + p.y26;
    });

    return { max25, sum25, sum26, sumTotal };
  }, []);

  // Customer Base Max
  const maxCustomerBase = useMemo(() => {
    // Original scaling mapped 33323 to 85% width. Max calculated scale = max / 0.85
    const highest = Math.max(...dashboardData.customerBase.map((c) => c.all));
    return highest / 0.85;
  }, []);

  // Order Buckets Max
  const maxOrderBucket = useMemo(() => {
    // Original mapped 16673 to 95% height.
    const highest = Math.max(...dashboardData.orderBuckets.map((o) => o.val));
    return highest / 0.95;
  }, []);

  // Helper formatter
  const formatNum = (num: number) => num.toLocaleString();

  return (
    <div className="mx-auto max-w-[1900px] p-2 bg-[#F3F4F6] min-h-screen">
      {/* ================= WHOLE DASHBOARD ================= */}
      <div className="flex flex-col xl:grid xl:grid-cols-[1fr_8px_1fr] gap-3">
        {/* ================================================= */}
        {/* ================= LEFT SIDE ====================== */}
        {/* ================================================= */}
        <div className="pr-1 w-full overflow-hidden">
        {/* Floating Title */}
<div className="mb-3 flex justify-center px-2 sm:px-0">
  <div className="relative flex min-h-[46px] w-full sm:w-[90%] xl:w-[75%] py-2 sm:py-0 items-center justify-center rounded-lg border border-[#e2e2e2] bg-white shadow-sm">
    
    {/* Left Icon (Gauge) */}
    {/* Added top-1/2 -translate-y-1/2 so it stays vertically centered if the text wraps and container grows */}
    <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#222]">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[20px] h-[20px] sm:w-[26px] sm:h-[26px]">
        {/* Outer Arch */}
        <path d="M3 17.5C3 12.5294 7.02944 8.5 12 8.5C16.9706 8.5 21 12.5294 21 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        {/* Inner Dashed Arch */}
        <path d="M5.5 17.5C5.5 13.9101 8.41015 11 12 11C15.5899 11 18.5 13.9101 18.5 17.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="2 3"/>
        {/* Needle */}
        <path d="M12 17.5L15 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        {/* Base / Pivot */}
        <path d="M9.5 18H14.5V20.5H9.5V18Z" fill="white" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
        <circle cx="12" cy="17.5" r="1.5" fill="currentColor"/>
      </svg>
    </div>

    {/* Title Text */}
    {/* Added padding (px-10 sm:px-14) to prevent text from colliding with the absolute positioned left/right elements */}
    <h2 className="text-[14px] sm:text-[17px] font-extrabold text-[#111] tracking-wide text-center leading-snug px-10 sm:px-14">
      Current Year: Financial & Risk Snapshot
    </h2>

    {/* Right Gray Indicator Bar */}
    <div className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 h-[18px] sm:h-[22px] w-[4px] sm:w-[5px] rounded-[2px] bg-[#d1d1d1]" />
    
  </div>
</div>

          {/* ================= TOP CARDS ================= */}
          <div className="flex flex-col xl:grid xl:h-[280px] xl:grid-cols-[8.6fr_2.4fr] gap-4 xl:gap-2 mb-4">
            {/* Left Area (KPI Grid) */}
            <div className="rounded border border-[#d6d6d6] bg-white p-3 shadow-sm flex flex-col items-center justify-center relative overflow-x-auto w-full">
              {/* Outer white card with border and shadow, overflow visible for floating badges */}
              <div className="flex min-w-[700px] xl:w-full relative z-10 p-[2px]">
                {/* Inner grid container creating the white gap lines */}
                <div className="flex flex-1 gap-[2px] w-full bg-white rounded-md">
                  {/* Column 1: Row Headers */}
                  <div className="flex flex-col gap-[2px] w-[130px]">
                    <div className="h-[110px] bg-[#9b855b] text-white flex flex-col items-center justify-center p-2 text-center">
                      <span className="text-[14px] font-bold leading-snug tracking-wide">
                        Current Year
                        <br />
                        Performance
                        <br />
                        Snapshot
                      </span>
                    </div>
                    <div className="h-[70px] bg-[#f4f0e6] flex flex-col items-center justify-center p-2 text-center rounded-bl-[5px]">
                      <span className="text-[26px] font-bold text-[#222] leading-none mb-1">
                        {dashboardData.kpis.margin.val} %
                      </span>
                      <span className="text-[11px] text-[#555] font-semibold">
                        {dashboardData.kpis.margin.label}
                      </span>
                    </div>
                  </div>

                  {/* Column 2: Gross Sales & Net Revenue */}
                  <div className="flex flex-col gap-[2px] flex-1 mt-[40px]">
                    <div className="relative h-[70px] bg-[#f4f0e6] flex flex-col items-center justify-center p-2 text-center">
                      <div className="absolute -top-[25px] left-1/2 -translate-x-1/2 bg-white rounded-t border border-[#e2e2e2] px-3 py-[2px] text-[13px] font-extrabold text-[#297037] z-20 whitespace-nowrap">
                        {dashboardData.kpis.col1.top.percent} %
                      </div>
                      <span className="text-[28px] font-bold text-[#222] leading-none mb-1 mt-2">
                        {dashboardData.kpis.col1.top.val}K
                      </span>
                      <span className="text-[11px] text-[#555] font-semibold">
                        {dashboardData.kpis.col1.top.title}
                      </span>
                    </div>
                    <div className="relative h-[70px] bg-[#f4f0e6] flex flex-col items-center justify-center p-2 text-center">
                      <span className="text-[28px] font-bold text-[#222] leading-none mb-1">
                        {dashboardData.kpis.col1.bot.val}K
                      </span>
                      <span className="text-[11px] text-[#555] font-semibold mb-1">
                        {dashboardData.kpis.col1.bot.title}
                      </span>
                      <div className="absolute -bottom-[25px] left-1/2 -translate-x-1/2 bg-white rounded-b border border-[#e2e2e2] px-3 py-[2px] text-[13px] font-extrabold text-[#297037] z-20 whitespace-nowrap">
                        {dashboardData.kpis.col1.bot.percent} %
                      </div>
                    </div>
                  </div>

                  {/* Column 3: Net Revenue (Ozeesalon) & Net Revenue (Delivered) */}
                  <div className="flex flex-col gap-[2px] flex-1 mt-[40px]">
                    <div className="relative h-[70px] bg-[#295c55] flex flex-col items-center justify-center p-2 text-center">
                      <div className="absolute -top-[26px] left-1/2 -translate-x-1/2 bg-white rounded-t border border-[#e2e2e2] px-3 py-[2px] text-[13px] font-extrabold text-[#297037] z-20 whitespace-nowrap">
                        {dashboardData.kpis.col2.top.percent} %
                      </div>
                      <span className="text-[28px] font-bold text-white leading-none mb-1 mt-2">
                        {dashboardData.kpis.col2.top.val}K
                      </span>
                      <span className="text-[11px] text-gray-200 font-medium tracking-wide">
                        {dashboardData.kpis.col2.top.title}
                      </span>
                    </div>
                    <div className="h-[70px] bg-[#295c55] flex flex-col items-center justify-center p-2 text-center">
                      <span className="text-[28px] font-bold text-white leading-none mb-1">
                        {dashboardData.kpis.col2.bot.val}K
                      </span>
                      <span className="text-[11px] text-gray-200 font-medium tracking-wide">
                        {dashboardData.kpis.col2.bot.title}
                      </span>
                    </div>
                  </div>

                  {/* Column 4: Avg Net per Order & Net Sales/Service H. */}
                  <div className="flex flex-col gap-[2px] flex-1 mt-[40px]">
                    <div className="relative h-[70px] bg-[#f4f0e6] flex flex-col items-center justify-center p-2 text-center rounded-tr-[5px]">
                      <div className="absolute -top-[26px] left-1/2 -translate-x-1/2 bg-white rounded-t border border-[#e2e2e2] px-3 py-[2px] text-[13px] font-extrabold text-[#297037] z-20 whitespace-nowrap">
                        {dashboardData.kpis.col3.top.percent} %
                      </div>
                      <span className="text-[28px] font-bold text-[#222] leading-none mb-1 mt-2">
                        {dashboardData.kpis.col3.top.val}
                      </span>
                      <span className="text-[11px] text-[#555] font-semibold">
                        {dashboardData.kpis.col3.top.title}
                      </span>
                    </div>
                    <div className="relative h-[70px] bg-[#f4f0e6] flex flex-col items-center justify-center p-2 text-center rounded-br-[5px]">
                      <span className="text-[28px] font-bold text-[#222] leading-none mb-1">
                        {dashboardData.kpis.col3.bot.val}
                      </span>
                      <span className="text-[11px] text-[#555] font-semibold mb-1">
                        {dashboardData.kpis.col3.bot.title}
                      </span>
                      <div className="absolute -bottom-[25px] left-1/2 -translate-x-1/2 bg-white rounded-b border border-[#e2e2e2] px-3 py-[2px] text-[13px] font-extrabold text-[#c92a2a] z-20 whitespace-nowrap">
                        {dashboardData.kpis.col3.bot.percent} %
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Target Revenue */}
            <div className="rounded border border-[#d6d6d6] bg-white p-3 shadow-sm flex flex-col items-center justify-center relative w-full xl:w-auto">
              <div className="flex flex-col items-center w-full">
                {/* Header */}
                <div className="flex items-center justify-center gap-2 w-full mb-2 mt-1">
                  <div>
                    <svg
                      fill="#000000"
                      version="1.1"
                      id="Capa_1"
                      xmlns="http://www.w3.org/2000/svg"
                      xmlnsXlink="http://www.w3.org/1999/xlink"
                      width="44"
                      height="44"
                      viewBox="0 0 415.881 415.881"
                      xmlSpace="preserve"
                    >
                      <g>
                        <g>
                          <path d="M179.641,189.565c2.455,0,4.869,0.193,7.223,0.561l36.999-36.998c-13.193-7.048-28.249-11.051-44.221-11.051 c-51.92,0-94.162,42.241-94.162,94.162c0,51.921,42.242,94.162,94.162,94.162s94.161-42.241,94.161-94.162 c0-15.973-4.002-31.027-11.051-44.22l-36.997,36.999c0.367,2.354,0.56,4.766,0.56,7.222c0,25.736-20.937,46.674-46.672,46.674 c-25.736,0-46.674-20.938-46.674-46.674S153.905,189.565,179.641,189.565z" />
                          <path d="M290.454,164.316c13.488,20.712,21.338,45.417,21.338,71.922c0,72.87-59.281,132.153-132.15,132.153 c-72.869,0-132.153-59.283-132.153-132.152s59.283-132.153,132.152-132.153c26.508,0,51.211,7.851,71.924,21.34l34.104-34.104 c-29.738-21.817-66.402-34.724-106.027-34.724c-99.055,0-179.641,80.587-179.641,179.641c0,99.054,80.586,179.642,179.641,179.642 c99.054,0,179.638-80.588,179.638-179.642c0-39.626-12.904-76.29-34.721-106.026L290.454,164.316z" />
                          <path d="M415.415,56.64c-1.119-3.539-4.119-6.157-7.775-6.793l-35.449-6.157l-6.156-35.45c-0.637-3.656-3.256-6.655-6.793-7.774 c-3.537-1.122-7.402-0.178-10.027,2.447l-27.412,27.411c-1.863,1.864-2.91,4.393-2.912,7.029l0.002,40.896l-148.1,148.096 c-5.176,5.177-5.176,13.566,0,18.743c5.178,5.175,13.568,5.177,18.744,0L337.632,96.991h40.896c2.635,0,5.164-1.047,7.027-2.911 l27.412-27.413C415.593,64.044,416.536,60.177,415.415,56.64z" />
                        </g>
                      </g>
                    </svg>
                  </div>
                  <span className="text-[14px] font-extrabold leading-tight text-center text-[#222]">
                    Target Revenue
                    <br />
                    Tracking
                  </span>
                </div>

                {/* Target of the year */}
                <span className="text-[11px] text-[#888] mb-[6px] font-medium">
                  Target of the year
                </span>

                {/* Number Box with full border */}
                <div className="border border-gray-200 px-3 py-[4px] mb-4 w-[85%] flex justify-center">
                  <span className="text-[14px] font-medium text-[#444]">
                    {formatNum(dashboardData.targetRevenue.target)} {dashboardData.global.currency}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center w-full mt-1">
                {/* Main Value */}
                <span className="text-[32px] font-extrabold text-[#c92a2a] leading-none mb-[6px]">
                  {formatNum(dashboardData.targetRevenue.ytd)}K
                </span>

                {/* YTD Target label & accent line */}
                <span className="text-[11px] font-bold text-[#111] mb-[4px]">
                  YTD Target
                </span>
                <div className="h-[2.5px] w-[75px] bg-[#295c55] mb-4"></div>

                {/* Footer Metrics */}
                <div className="flex justify-between w-full px-2 mb-1">
                  <span className="text-[20px] font-extrabold text-[#c92a2a] leading-none">
                    {dashboardData.targetRevenue.gapVsPlanVal}K
                  </span>
                  <span className="text-[20px] font-extrabold text-[#c92a2a] leading-none">
                    {dashboardData.targetRevenue.gapVsPlanPercent} %
                  </span>
                </div>

                {/* Gap Vs Plan */}
                <span className="text-[11px] font-extrabold text-[#333]">
                  Gap Vs Plan
                </span>
              </div>
            </div>
          </div>

          {/* Revenue Concentration */}
          <div className="rounded-lg border border-[#e2e2e2] bg-white shadow-sm flex flex-col pt-3 pb-3 mb-3 w-full overflow-x-auto">
            <div className="min-w-[700px]">
              {/* Section Title */}
              <h3 className="text-center font-bold text-[15px] text-[#111] mb-3">
                Revenue Concentration & Product Dependency
              </h3>

              <div className="flex px-3 gap-4">
                {/* Left side boxes */}
                <div className="w-[150px] flex flex-col gap-4 justify-center">
                  <div className="text-center flex flex-col items-center">
                    <span className="text-[11px] font-bold text-[#333] leading-tight block mb-1 underline decoration-gray-500 underline-offset-2">
                      Top 5 Products share
                      <br />
                      of total orders:
                    </span>
                    <div className="bg-[#5c5d5f] w-[130px] text-white text-[28px] font-bold py-1.5 rounded-[5px] shadow-sm">
                      {dashboardData.revenueConcentration.top5OrdersShare} %
                    </div>
                  </div>
                  <div className="text-center flex flex-col items-center mt-1">
                    <span className="text-[11px] font-bold text-[#333] leading-tight block mb-1 underline decoration-gray-500 underline-offset-2">
                      Top 5 Products share
                      <br />
                      of total net sales:
                    </span>
                    <div className="bg-[#5c5d5f] w-[130px] text-white text-[28px] font-bold py-1.5 rounded-[5px] shadow-sm">
                      {dashboardData.revenueConcentration.top5SalesShare} %
                    </div>
                  </div>
                </div>

                {/* Table */}
                <div className="flex-1 overflow-hidden">
                  <table className="w-full text-left text-[11px] border-collapse border border-[#a3a3a3]">
                    <thead>
                      <tr className="bg-[#eae4d4] text-[#111]">
                        <th className="p-1 pl-2 border border-[#a3a3a3] font-medium w-[28%] align-top">
                          Product title (EN)
                        </th>
                        <th className="p-1 border border-[#a3a3a3] font-medium w-[12%] align-top">
                          No.
                          <br />
                          Customers
                        </th>
                        <th className="p-1 border border-[#a3a3a3] font-medium w-[14%] align-top">
                          Orders
                          <br />
                          (Invoices)
                        </th>
                        <th className="p-1 pl-2 border border-[#a3a3a3] font-medium w-[14%] align-top">
                          Net Sales
                          <div className="mt-1 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[5px] border-t-[#111] block"></div>
                        </th>
                        <th className="p-1 border border-[#a3a3a3] font-medium w-[16%] align-top">
                          Net_Revenue
                          <br />
                          (Ozeesalon) %
                        </th>
                        <th className="p-1 border border-[#a3a3a3] font-medium w-[12%] align-top">
                          Gross
                          <br />
                          Margin
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {dashboardData.revenueConcentration.products.map((p, i) => {
                        const barWidth = `${(p.orders / revConcStats.maxOrders) * 100}%`;
                        return (
                          <tr key={i} className="bg-white">
                            <td className="p-1 pl-2 border border-[#a3a3a3] text-[#222]">
                              {p.name}
                            </td>
                            <td className="p-1 border-y border-[#a3a3a3] border-r-[1.5px] border-r-black border-dotted text-right pr-2 text-[#222]">
                              {p.customers}
                            </td>
                            <td className="p-0 border border-[#a3a3a3] relative h-[22px]">
                              <div
                                className="absolute left-0 top-[1px] bottom-[1px] bg-[#a79b7d]"
                                style={{ width: barWidth }}
                              ></div>
                              <div className="relative z-10 text-right pr-2 text-[#111] font-medium flex items-center justify-end h-full">
                                {p.orders}
                              </div>
                            </td>
                            <td
                              className={`p-1 border border-[#a3a3a3] text-right pr-2 font-medium text-[#111] ${
                                heatColors[i % heatColors.length]
                              }`}
                            >
                              {p.sales}K
                            </td>
                            <td className="p-1 border border-[#a3a3a3] text-right pr-2 text-[#222]">
                              {p.revPercent} %
                            </td>
                            <td className="p-1 border border-[#a3a3a3] text-right pr-2 text-[#222]">
                              {p.marginPercent.toFixed(1)} %
                            </td>
                          </tr>
                        );
                      })}
                      <tr className="bg-[#eae4d4] font-bold text-[#111]">
                        <td className="p-1 pl-2 border border-[#a3a3a3]">Total</td>
                        <td className="p-1 border border-[#a3a3a3] text-right pr-2">
                          {revConcStats.customers}
                        </td>
                        <td className="p-1 border border-[#a3a3a3] text-right pr-2">
                          {revConcStats.orders}
                        </td>
                        <td className="p-1 border border-[#a3a3a3] text-right pr-2">
                          {revConcStats.sales}K
                        </td>
                        <td className="p-1 border border-[#a3a3a3] text-right pr-2">
                          {revConcStats.avgRev} %
                        </td>
                        <td className="p-1 border border-[#a3a3a3] text-right pr-2">
                          {revConcStats.avgMargin} %
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-3 flex flex-col xl:grid xl:grid-cols-12 gap-3 xl:h-[270px] h-auto">
            {/* Service Hours Booked */}
            <div className="xl:col-span-4 rounded-lg border border-[#e2e2e2] bg-white shadow-sm p-4 flex flex-col relative w-full h-full">
              <h3 className="text-[14px] font-bold text-[#333] text-center mb-6">
                Total Service Hours Booked
              </h3>

              <div className="relative flex justify-center items-center w-full mb-2">
                {/* Floating Labels */}
                <div className="absolute left-0 top-[22%] text-[11px] font-medium text-[#777]">
                  Other {dashboardData.serviceHours.otherPercent}%
                </div>
                <div className="absolute right-0 bottom-[5%] text-[11px] font-medium text-[#777]">
                  Ozeesalon {dashboardData.serviceHours.ozeesalonPercent}%
                </div>

                {/* Precise SVG Donut Chart */}
                <div className="relative w-[155px] h-[155px] flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-[200deg]" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="transparent" stroke="#d5d8dc" strokeWidth="12" />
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
                    />
                  </svg>

                  {/* Inner Text */}
                  <div className="absolute flex flex-col items-center justify-center text-center">
                    <span className="text-[28px] font-extrabold text-[#333] leading-none mb-1.5">
                      {formatNum(dashboardData.serviceHours.total)}
                    </span>
                    <span className="text-[10px] text-[#888] font-medium tracking-wide">
                      Service Hours (Total)
                    </span>
                    <span className="text-[13px] font-bold text-[#297037] mt-1.5">
                      {dashboardData.serviceHours.percentGrowth} %
                    </span>
                  </div>
                </div>
              </div>

              {/* Thin Divider Line */}
              <div className="w-full h-[1px] bg-[#e5e7eb] my-3"></div>

              {/* Bottom Metrics */}
              <div className="mt-auto w-full flex justify-between items-end pb-1 px-1">
                <span className="text-[24px] font-extrabold text-[#333] leading-none">
                  {formatNum(dashboardData.serviceHours.delivered24h)}
                </span>
                <span className="text-[11px] text-[#888] text-right leading-tight font-medium">
                  Delivered or scheduled
                  <br />
                  within the next 24 hours
                </span>
              </div>
            </div>

            {/* Deferred Revenue */}
            <div className="xl:col-span-8 rounded-lg border border-[#be2222] bg-white shadow-sm p-[10px] flex flex-col w-full h-full">
              {/* Top Row */}
              <div className="flex flex-col sm:flex-row gap-[10px] mb-5">
                <div className="w-full sm:w-[45%] bg-[#cccccc] rounded-[6px] p-2 flex items-center justify-center text-center">
                  <span className="font-extrabold text-[15px] text-[#111] leading-tight">
                    Deferred Revenue &
                    <br />
                    Service Liability
                  </span>
                </div>
                <div className="flex-1 flex gap-[10px]">
                  <div className="flex-1 bg-[#be2222] text-white rounded-[6px] py-3 flex flex-col items-center justify-center shadow-sm">
                    <span className="text-[26px] font-bold leading-none mb-1.5">
                      {dashboardData.deferredRevenue.totalDeferred}K
                    </span>
                    <span className="text-[11px] font-semibold tracking-wide">Deferred Revenue</span>
                  </div>
                  <div className="flex-1 bg-[#be2222] text-white rounded-[6px] py-3 flex flex-col items-center justify-center shadow-sm">
                    <span className="text-[26px] font-bold leading-none mb-1.5">
                      {dashboardData.deferredRevenue.ozeesalon}K
                    </span>
                    <span className="text-[11px] font-semibold tracking-wide">Ozeesalon</span>
                  </div>
                </div>
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
                {/* Left Bar Chart */}
                <div>
                  <div className="text-[11px] font-bold text-[#111] mb-4 leading-tight">
                    Orders (Invoices) by Year (Liability
                    <br />
                    &gt;3Months)
                  </div>

                  <div className="relative z-0 pl-1">
                    {/* Faint Red Vertical Axis Line */}
                    <div className="absolute left-[38px] top-1 bottom-1 w-[1.5px] bg-[#fca5a5] -z-10"></div>

                    <div className="flex flex-col gap-[14px]">
                      {dashboardData.deferredRevenue.byYear.map((d, i) => {
                        const widthStr = `${(d.val / maxDefRevByYear) * 90}%`;
                        return (
                          <div key={i} className="flex items-center relative">
                            {/* Year Label */}
                            <span className="text-[11px] font-semibold text-[#333] w-[38px] bg-white pr-2">
                              {d.year}
                            </span>

                            {/* Horizontal Dotted Line Background */}
                            <div className="absolute left-[38px] right-0 border-b-[1.5px] border-dotted border-gray-300 top-1/2 -z-20"></div>

                            {/* Bar & Badge */}
                            <div className="flex-1 flex items-center pl-[1px]">
                              {/* Show red bar if proportional width is noticeable */}
                              {(d.val / maxDefRevByYear) * 90 > 2 && (
                                <div className="h-[20px] bg-[#be2222]" style={{ width: widthStr }}></div>
                              )}
                              <div className="bg-[#e0e0e0] text-[#111] text-[10px] font-bold px-1.5 py-[2px] rounded ml-1 shadow-sm">
                                {d.val}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Bar Chart */}
                <div className="sm:pl-4">
                  <div className="text-[11px] font-bold text-[#111] mb-6">
                    Service Liability by Delivery_Age_Bucket
                  </div>

                  <div className="flex flex-col gap-6 mt-10">
                    {dashboardData.deferredRevenue.liability.map((l, i) => {
                      const widthStr = `${(l.val / totalLiability) * 90}%`;
                      return (
                        <div key={i} className="flex items-center">
                          <span className="text-[11px] font-semibold text-[#333] w-[75px] text-right pr-3 leading-tight">
                            {l.label}
                          </span>
                          <div className="flex-1 flex items-center">
                            <div className="h-[38px] bg-[#be2222]" style={{ width: widthStr }}></div>
                            <div className="bg-[#e0e0e0] text-[#111] text-[10px] font-bold px-1.5 py-[2px] rounded ml-1 shadow-sm">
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
          </div>
        </div>

        {/* ================================================= */}
        {/* ================ CENTER DIVIDER ================= */}
        {/* ================================================= */}
        <div className="hidden xl:flex justify-center items-start pt-8">
          <div className="relative h-[95%] w-[8px] rounded-full bg-gradient-to-b from-gray-500 to-gray-400 border border-gray-600 shadow-inner" />
        </div>

        {/* ================================================= */}
        {/* ================= RIGHT SIDE ==================== */}
        {/* ================================================= */}
        <div className="xl:pl-1 w-full overflow-hidden">
          {/* Floating Title */}
         {/* Floating Title */}
<div className="mb-3 flex justify-center px-2 sm:px-0">
  <div className="relative flex min-h-[46px] w-full sm:w-[90%] xl:w-[75%] py-2 sm:py-0 items-center justify-center rounded-lg border border-[#e2e2e2] bg-white shadow-sm">
    
    {/* Left Icon (Trend / Chart) */}
    {/* Added top-1/2 -translate-y-1/2 so it stays vertically centered if the text wraps */}
    <div className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#222]">
      <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[20px] h-[20px] sm:w-[24px] sm:h-[24px]">
        {/* Bar 1 */}
        <path d="M5 16V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        {/* Bar 2 */}
        <path d="M12 11V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        {/* Bar 3 */}
        <path d="M19 14V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        {/* Trend Line Overlay */}
        <path d="M3 14L9 7L14 11L21 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>

    {/* Title Text */}
    {/* Added side padding (px-10 sm:px-14) to prevent collision with absolute icons on narrow screens */}
    <h2 className="text-[14px] sm:text-[17px] font-extrabold text-[#111] tracking-wide text-center leading-snug px-10 sm:px-14">
      Trends & Structural Risk (2022 → Today)
    </h2>

    {/* Right Gray Indicator Bar */}
    <div className="absolute right-3 sm:right-3.5 top-1/2 -translate-y-1/2 h-[18px] sm:h-[22px] w-[4px] sm:w-[5px] rounded-[2px] bg-[#d1d1d1]" />
    
  </div>
</div>

          {/* Revenue Trend */}
          <div className="rounded-lg border border-[#e2e2e2] bg-white p-4 mb-3 relative flex flex-col h-[280px]">
            {/* Header Section */}
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div>
                <h3 className="text-[13px] font-bold text-[#333] tracking-wide">Net Sales & Discount Trends</h3>
                <div className="flex items-center gap-4 mt-2.5 text-[11px] text-[#666] font-semibold">
                  <span className="flex items-center gap-1.5">
                    <div className="w-[11px] h-[11px] rounded-full border-[2px] border-[#777]"></div>
                    Net Revenue
                  </span>
                  <span className="flex items-center gap-1.5">
                    <div className="w-[11px] h-[11px] rounded-full bg-[#8b7b62]"></div>
                    Discount
                  </span>
                </div>
              </div>

              {/* Controls / Selectors */}
              <div className="flex gap-2 items-center absolute left-1/2 -translate-x-1/2 top-0">
                <div className="border border-[#e2e2e2] bg-white rounded-[4px] px-2 py-1 text-[11px] text-[#555] font-medium flex items-center justify-between w-[60px] shadow-sm cursor-pointer">
                  Last{" "}
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
                <div className="border border-[#e2e2e2] bg-white rounded-[4px] px-2 py-1 text-[11px] text-[#333] font-medium w-[30px] text-center shadow-sm">
                  1
                </div>
                <div className="border border-[#e2e2e2] bg-white rounded-[4px] px-2 py-1 text-[11px] text-[#555] font-medium flex items-center justify-between w-[70px] shadow-sm cursor-pointer">
                  Years{" "}
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>
              </div>
            </div>

            {/* Chart Area */}
            <div className="relative w-[88%] mx-auto h-[120px] mt-2">
              {/* Y-Axis Left (Net Revenue) */}
              <div className="absolute left-[-35px] top-0 bottom-0 flex flex-col justify-between text-[10px] font-semibold text-[#888] py-0 text-right pr-2">
                <span>2M</span>
                <span>0M</span>
              </div>

              {/* Y-Axis Right (Discount %) */}
              <div className="absolute right-[-40px] top-0 bottom-0 flex flex-col justify-between text-[10px] font-semibold text-[#888] py-0 pl-2">
                <span>40 %</span>
                <span>20 %</span>
                <span>0 %</span>
              </div>

              {/* Horizontal Grid Lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                <div className="w-full border-b border-dotted border-[#c4c4c4]"></div>
                <div className="w-full border-b border-dotted border-[#c4c4c4]"></div>
                <div className="w-full border-b border-dotted border-[#c4c4c4]"></div>
              </div>

              {/* Vertical Quarter Separators */}
              <div className="absolute top-[10px] bottom-[-45px] left-[30%] border-l border-dotted border-[#c4c4c4] pointer-events-none"></div>
              <div className="absolute top-[10px] bottom-[-45px] left-[60%] border-l border-dotted border-[#c4c4c4] pointer-events-none"></div>
              <div className="absolute top-[10px] bottom-[-45px] left-[90%] border-l border-dotted border-[#c4c4c4] pointer-events-none"></div>

              {/* Bars & X-Axis Labels */}
              <div className="absolute inset-0 flex justify-between items-end px-[2%]">
                {dashboardData.trends.months.map((bar, i) => {
                  const hStr = `${(bar.sales / trendMaxSales) * 100}%`;
                  return (
                    <div key={i} className="flex flex-col items-center w-[7.5%] h-full justify-end relative z-10">
                      <div className="text-[9px] font-semibold text-[#777] absolute top-[-18px]">
                        {bar.sales}M
                      </div>
                      <div className="w-full border border-[#555] bg-white" style={{ height: hStr }}></div>

                      {/* Multiline X-Axis Label */}
                      <div className="absolute top-[100%] mt-2 flex flex-col items-center w-[50px]">
                        <span className="text-[10px] font-medium text-[#555]">{bar.name}</span>
                        {bar.quarter && <span className="text-[10px] font-medium text-[#888] mt-[2px]">{bar.quarter}</span>}
                        {bar.year && <span className="text-[10px] font-medium text-[#a3a3a3] mt-[2px]">{bar.year}</span>}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Polyline Overlay (Discount Trend) */}
              <svg className="absolute inset-0 h-full w-full pointer-events-none z-20" viewBox="0 0 1000 100" preserveAspectRatio="none">
                <polyline
                  points={trendPolylinePoints}
                  fill="none"
                  stroke="#8b7b62"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Product Mix */}
          <div className="rounded-lg border border-[#e2e2e2] bg-white flex overflow-hidden mb-3 h-[260px] w-full relative">
            <div className="flex w-full overflow-x-auto min-w-[500px]">
              {/* Left Dark Sidebar Label */}
              <div className="w-[34px] bg-[#6c6d70] flex items-center justify-center shrink-0">
                <div className="-rotate-90 whitespace-nowrap text-[11px] font-bold text-white text-center leading-[1.2] tracking-wider">
                  Net Sales Breakdown by
                  <br />
                  Product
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
                    {dashboardData.productMix.map((row, i) => {
                      const widthStr = `${(row.y25 / productMixStats.max25) * 95}%`;
                      return (
                        <tr key={i} className="border-b border-[#e5e5e5]">
                          <td className="p-0.5 pl-2 text-[#333] border-r border-[#a3a3a3] truncate">
                            {row.slug}
                          </td>

                          {/* 2025 Column with inline Bar Chart */}
                          <td className="p-0 relative h-[21px]">
                            {/* Dotted Y-Axis line */}
                            <div className="absolute left-0 top-0 bottom-0 border-l-[1.5px] border-dotted border-[#888] z-10"></div>
                            {/* Gold Bar */}
                            <div className="absolute left-[1px] top-[2px] bottom-[2px] bg-[#c8b28f]" style={{ width: widthStr }}></div>
                            {/* Cell Text */}
                            <div className="relative z-20 text-right pr-2 text-[#111] flex items-center justify-end h-full">
                              {formatNum(row.y25)}K
                            </div>
                          </td>

                          {/* 2026 Column */}
                          <td className="p-0 relative border-l-[1.5px] border-dotted border-[#888]">
                            <div className="relative z-20 text-right pr-2 text-[#111] flex items-center justify-end h-full">
                              {formatNum(row.y26)}K
                            </div>
                          </td>

                          {/* Total Column */}
                          <td className="p-0.5 pr-2 text-right font-extrabold text-[#111] border-l border-[#a3a3a3]">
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
                        {formatNum(productMixStats.sum25)}K
                      </td>
                      <td className="py-1.5 pr-2 text-right border-l-[1.5px] border-dotted border-[#888]">
                        {formatNum(productMixStats.sum26)}K
                      </td>
                      <td className="py-1.5 pr-2 text-right font-extrabold border-l border-[#a3a3a3]">
                        {formatNum(productMixStats.sumTotal)}K
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-3 flex flex-col xl:grid xl:grid-cols-12 gap-3 xl:h-[312px] mb-4 w-full h-auto">
            {/* Customer Base Evolution */}
            <div className="xl:col-span-6 rounded-lg border border-[#e2e2e2] bg-white p-4 relative flex flex-col w-full h-[312px] xl:h-full">
              <h3 className="text-[14px] font-bold text-center text-[#333] mb-2 tracking-wide">
                Customer Base Evolution
              </h3>

              {/* Legend */}
              <div className="flex items-center gap-4 text-[11px] font-medium text-[#666] mb-3">
                <span className="flex items-center gap-1.5">
                  <div className="w-[10px] h-[10px] rounded-full bg-[#6a6a6a]"></div> All Customers
                </span>
                <span className="flex items-center gap-1.5">
                  <div className="w-[10px] h-[10px] rounded-full bg-[#e6d8c3]"></div> New Customers
                </span>
              </div>

              {/* Chart Container */}
              <div className="flex-1 relative w-full flex mt-2">
                {/* Y-axis Labels (Years) */}
                <div className="flex flex-col justify-between w-[35px] text-[11px] font-semibold text-[#666] py-[6px] z-10 shrink-0">
                  {dashboardData.customerBase.map((c) => (
                    <span key={c.year}>{c.year}</span>
                  ))}
                </div>

                {/* Bar Area & X-axis */}
                <div className="flex-1 relative flex flex-col">
                  {/* Gridlines */}
                  <div className="absolute top-0 bottom-[18px] left-[0%] border-l border-dotted border-[#d1d1d1]"></div>
                  <div className="absolute top-0 bottom-[18px] left-[50%] border-l border-dotted border-[#d1d1d1]"></div>

                  {/* X-axis Labels */}
                  <div className="absolute bottom-[-5px] left-[-4px] text-[10px] text-[#888] font-medium">0K</div>
                  <div className="absolute bottom-[-5px] left-[50%] -translate-x-1/2 text-[10px] text-[#888] font-medium">20K</div>

                  {/* Bars Container */}
                  <div className="absolute inset-0 bottom-[20px] flex flex-col justify-between py-1">
                    {dashboardData.customerBase.map((row, i) => {
                      const allW = `${(row.all / maxCustomerBase) * 100}%`;
                      const newW = `${(row.newC / maxCustomerBase) * 100}%`;
                      return (
                        <div key={i} className="flex flex-col justify-center gap-[1px] relative w-full group">
                          {/* All Customers Bar */}
                          <div className="h-[10px] bg-[#6a6a6a] relative flex items-center" style={{ width: allW }}>
                            <span className="absolute left-[100%] pl-1.5 text-[10px] text-[#777] font-medium leading-none">
                              {row.all}
                            </span>
                          </div>
                          {/* New Customers Bar */}
                          <div className="h-[10px] bg-[#e6d8c3] relative flex items-center mt-[1px]" style={{ width: newW }}>
                            <span className="absolute left-[100%] pl-1.5 text-[10px] text-[#777] font-medium leading-none">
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

            {/* Customer Retention Structure */}
            <div className="xl:col-span-6 rounded-lg border border-[#e2e2e2] bg-white p-4 flex flex-col w-full h-[312px] xl:h-full">
              <h3 className="text-[14px] font-bold text-center text-[#333] mb-2 tracking-wide">
                Customer Retention Structure
              </h3>

              {/* Legend */}
              <div className="flex items-center justify-center gap-4 text-[10px] font-medium text-[#666] mb-3">
                <span className="flex items-center gap-1">
                  <div className="w-[10px] h-[10px] rounded-full bg-[#415e5a]"></div> Repeat Customers (&gt;2 Orders)
                </span>
                <span className="flex items-center gap-1">
                  <div className="w-[10px] h-[10px] rounded-full bg-[#8c7b55]"></div> Customers (Exactly 1 Order)
                </span>
              </div>

              {/* Top Stacked Chart */}
              <div className="relative h-[90px] w-full flex px-[5%]">
                {/* Y Axis */}
                <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[10px] font-semibold text-[#888] pb-4">
                  <span>100%</span>
                  <span className="pr-1">50%</span>
                  <span className="pr-2">0%</span>
                </div>

                {/* Gridlines */}
                <div className="absolute left-[30px] right-0 top-[6px] border-t border-dotted border-[#d1d1d1]"></div>
                <div className="absolute left-[30px] right-0 top-1/2 -translate-y-1/2 border-t border-dotted border-[#d1d1d1]"></div>
                <div className="absolute left-[30px] right-0 bottom-[20px] border-t border-dotted border-[#d1d1d1]"></div>

                {/* Bars */}
                <div className="flex-1 flex justify-around items-end h-[calc(100%-20px)] relative z-10 pl-4">
                  {/* 2025 */}
                  <div className="w-[60px] h-full flex flex-col justify-end relative">
                    <div
                      className="w-full bg-[#8c7b55] flex items-center justify-center text-white text-[10px] font-medium"
                      style={{ height: `${dashboardData.retention.y25.repeat}%` }}
                    >
                      {dashboardData.retention.y25.repeat}%
                    </div>
                    <div
                      className="w-full bg-[#415e5a] flex items-center justify-center text-white text-[10px] font-medium"
                      style={{ height: `${dashboardData.retention.y25.single}%` }}
                    >
                      {dashboardData.retention.y25.single}%
                    </div>
                    <span className="absolute -bottom-[18px] left-1/2 -translate-x-1/2 text-[10px] text-[#666] font-semibold">
                      2025
                    </span>
                  </div>
                  {/* 2026 */}
                  <div className="w-[60px] h-full flex flex-col justify-end relative">
                    <div
                      className="w-full bg-[#8c7b55] flex items-center justify-center text-white text-[10px] font-medium"
                      style={{ height: `${dashboardData.retention.y26.repeat}%` }}
                    >
                      {dashboardData.retention.y26.repeat}%
                    </div>
                    <div
                      className="w-full bg-[#415e5a]"
                      style={{ height: `${dashboardData.retention.y26.single}%` }}
                    ></div>
                    <span className="absolute -bottom-[18px] left-1/2 -translate-x-1/2 text-[10px] text-[#666] font-semibold">
                      2026
                    </span>
                  </div>
                </div>
              </div>

              {/* Bottom Histogram */}
              <div className="flex-1 mt-4 relative w-full flex flex-col pt-2">
                <h4 className="text-[11px] font-bold text-[#333] mb-1 z-10">
                  Customers by Order Bucket
                </h4>

                <div className="relative flex-1 mt-2">
                  {/* Y Axis */}
                  <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[10px] font-semibold text-[#888] pb-[18px]">
                    <span>20K</span>
                    <span>10K</span>
                    <span className="pr-1">0K</span>
                  </div>

                  {/* Gridlines */}
                  <div className="absolute left-[25px] right-0 top-[4px] border-t border-dotted border-[#d1d1d1]"></div>
                  <div className="absolute left-[25px] right-0 top-1/2 -translate-y-[8px] border-t border-dotted border-[#d1d1d1]"></div>
                  <div className="absolute left-[25px] right-0 bottom-[16px] border-t border-dotted border-[#d1d1d1]"></div>

                  {/* Bars */}
                  <div className="absolute left-[25px] right-0 top-0 bottom-[18px] flex justify-around items-end z-10 pr-2">
                    {dashboardData.orderBuckets.map((bucket, i) => {
                      const hStr = `${(bucket.val / maxOrderBucket) * 100}%`;
                      // The first bar was specifically red in original
                      const isFirst = i === 0;
                      return (
                        <div
                          key={i}
                          className="flex flex-col items-center w-[44px] justify-end relative"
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}