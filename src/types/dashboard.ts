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

export interface ChartMetric {
  id: string;
  label: string;
  type: "bar" | "line";
  color: string;
  visible: boolean;
  format: "shortCurrency" | "currency" | "percentage" | "number";
}

export interface ChartDataPoint {
  name: string;
  quarter: string;
  year: string;
  date: string; // <-- ADDED: ISO Date string for calendar filtering (YYYY-MM-DD)
  [metricId: string]: string | number; 
}

export interface TrendsData {
  title: string;
  metrics: ChartMetric[];
  data: ChartDataPoint[];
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
  trends: TrendsData;
  productMix: ProductMixData[];
  customerBase: CustomerBaseData[];
  retention: {
    y25: { repeat: number; single: number };
    y26: { repeat: number; single: number };
  };
  orderBuckets: OrderBucket[];
}