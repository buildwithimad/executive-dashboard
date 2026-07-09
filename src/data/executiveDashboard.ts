import { DashboardData } from "@/types/dashboard";

const dashboardData: DashboardData = {
  global: { currency: "ر.س.", currentYear: 2026 },
  kpis: {
    margin: { val: 87.7, label: "Gross Margin" },
    col1: { top: { title: "Gross Sales (M)", val: 719.5, percent: 3.79 }, bot: { title: "Net Revenue", val: 630.65, percent: 4.2 } },
    col2: { top: { title: "Net Revenue (Ozeesalon)", val: 561.62, percent: 5.38 }, bot: { title: "Net Revenue (Delivered)", val: 596.7 } },
    col3: { top: { title: "Avg Net per Order", val: 297.05, percent: 4.94 }, bot: { title: "Net Sales/Service H.", val: 176.18, percent: -1.78 } },
  },
  targetRevenue: { target: 44000000, ytd: 1326, gapVsPlanVal: -695, gapVsPlanPercent: -52 },
  revenueConcentration: {
    top5OrdersShare: 40, top5SalesShare: 35,
    products: [
      { name: "classic-manicure-and-pedicure", customers: 261, orders: 271, sales: 61, revPercent: 97, marginPercent: 85.0 },
      { name: "hot-stone-massage", customers: 209, orders: 223, sales: 48, revPercent: 98, marginPercent: 89.3 },
      { name: "ozee-signature-massage", customers: 173, orders: 179, sales: 43, revPercent: 100, marginPercent: 84.7 },
      { name: "relaxation-massage", customers: 162, orders: 167, sales: 37, revPercent: 96, marginPercent: 88.4 },
      { name: "ozee-signature-massage-offer", customers: 31, orders: 31, sales: 32, revPercent: 100, marginPercent: 100.0 },
    ],
  },
  serviceHours: { otherPercent: 5, ozeesalonPercent: 95, total: 3413, percentGrowth: 3.9, delivered24h: 2331 },
  deferredRevenue: {
    totalDeferred: 799.79, ozeesalon: 772.25,
    byYear: [ { year: 2026, val: 91 }, { year: 2025, val: 3275 }, { year: 2024, val: 2442 }, { year: 2023, val: 1222 }, { year: 2022, val: 103 } ],
    liability: [ { label: "3-12 months", val: 694 }, { label: "≥ 12 months", val: 106 } ],
  },
  trends: {
    title: "Net Sales & Discount Trends",
    metrics: [
      { id: "sales", label: "Net Revenue", type: "bar", color: "#555", visible: true, format: "shortCurrency" },
      { id: "discount", label: "Discount", type: "line", color: "#8b7b62", visible: true, format: "percentage" }
    ],
    data: [
      { date: "2025-04-01", name: "April", quarter: "", year: "", sales: 1.4, discount: 15 },
      { date: "2025-05-01", name: "May", quarter: "Qtr 2", year: "", sales: 2.1, discount: 18 },
      { date: "2025-06-01", name: "June", quarter: "", year: "", sales: 2.4, discount: 14 },
      { date: "2025-07-01", name: "July", quarter: "", year: "", sales: 2.0, discount: 20 },
      { date: "2025-08-01", name: "August", quarter: "Qtr 3", year: "2025", sales: 2.1, discount: 30 },
      { date: "2025-09-01", name: "September", quarter: "", year: "", sales: 2.4, discount: 55 },
      { date: "2025-10-01", name: "October", quarter: "", year: "", sales: 2.4, discount: 60 },
      { date: "2025-11-01", name: "November", quarter: "Qtr 4", year: "", sales: 2.2, discount: 45 },
      { date: "2025-12-01", name: "December", quarter: "", year: "", sales: 1.9, discount: 24 },
      { date: "2026-01-01", name: "January", quarter: "Qtr 1", year: "2026", sales: 0.6, discount: 22 },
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
    { year: 2026, all: 1852, newC: 458 }, { year: 2025, all: 33323, newC: 23322 }, { year: 2024, all: 18802, newC: 13982 }, { year: 2023, all: 9499, newC: 7226 }, { year: 2022, all: 5450, newC: 5450 },
  ],
  retention: { y25: { repeat: 57.76, single: 42.24 }, y26: { repeat: 88.07, single: 11.93 } },
  orderBuckets: [
    { label: "1 order", val: 16673 }, { label: "2 orders", val: 5259 }, { label: "3-5 orders", val: 4692 }, { label: "6-10 orders", val: 1633 }, { label: ">10 orders", val: 707 },
  ],
};

export async function getExecutiveDashboard(): Promise<DashboardData> {
  return dashboardData;
}