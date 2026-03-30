// ============================================
// 类型定义 - TypeScript 严格化
// ============================================

// -------------------- Product Types --------------------
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  description: string;
  sizes: string[];
  colors: string[];
  sales: number;
  rating: number;
  reviews: number;
  featured: boolean;
}

// -------------------- Review Types --------------------
export interface Review {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export type ProductReviews = Record<string, Review[]>;

// -------------------- Dashboard Types --------------------
export interface DashboardStats {
  todayOrders: number;
  todaySales: number;
  todayVisitors: number;
  conversionRate: number;
  weeklySales: { day: string; sales: number }[];
}

// -------------------- AI Analysis Types --------------------
export type RecommendationLevel = "强烈推荐" | "推荐" | "观望" | "不推荐";

export interface AIProductSuggestion {
  id: string;
  name: string;
  category: string;
  reason: string;
  gmvForecast?: {
    month1: number;
    month3: number;
    month6: number;
  };
  marketScore?: number;
  competitionScore?: number;
  profitMargin?: number;
}

export interface AnalysisResult {
  id: string;
  productName: string;
  category: string;
  marketScore: number;      // 市场需求评分 0-100
  competitionScore: number; // 竞争强度 0-100
  profitMargin: number;     // 利润率 %
  recommendation: RecommendationLevel;
  gmvForecast: {
    month1: number;
    month3: number;
    month6: number;
  };
  reasons: string[];
  keywords: string[];
}

// -------------------- Forecast Types --------------------
export interface ForecastInput {
  name: string;
  category: string;
  price: number;
  targetMonth: string;
}

export interface ForecastResult {
  category: string;
  baseSales: number;
  growthRate: number;
  forecastData: ForecastDataPoint[];
  gmvForecast: {
    month1: number;
    month3: number;
    month6: number;
  };
  confidence: number;
  factors: ForecastFactor[];
}

export interface ForecastDataPoint {
  month: string;
  预测销量: number;
}

export interface ForecastFactor {
  name: string;
  impact: string;
  positive: boolean;
}

// -------------------- Historical Sales Data Type --------------------
export interface HistoricalSalesRecord {
  id: number;
  name: string;
  category: string;
  month: string;
  sales: number;
  revenue: number;
  growth: number;
  price: number;
  source: string;
}
export interface KeywordData {
  keyword: string;
  volume?: number;
  cpc?: number;
  competition?: string;
  trend?: "up" | "down" | "stable";
  hashtag?: string;
  posts?: number;
  mentions?: number;
}

export interface PlatformKeywords {
  amazon: KeywordData[];
  tiktok: KeywordData[];
  reddit: KeywordData[];
}

// -------------------- Competitor Types --------------------
export interface CompetitorStore {
  id: string;
  name: string;
  url: string;
  monthlySales: number;
  productCount: number;
  avgPrice: number;
  rating: number;
  followers: number;
}

export interface CompetitorProduct {
  id: string;
  name: string;
  price: number;
  sales: number;
  rating: number;
  reviews: number;
}

export interface CompetitorAnalysis {
  storeId: string;
  storeName: string;
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
  pricingStrategy: string;
  marketingStrategy: string;
}

// -------------------- ERP Types --------------------
export interface ERPProduct {
  id: string;
  name: string;
  category: string;
  supplier: string;
  cost: number;
  suggestedPrice: number;
  profitMargin: number;
  moq: number;
  leadTime: number;
  stock: number;
  salesVelocity: "low" | "medium" | "high";
}

// -------------------- Order Types --------------------
export type OrderStatus = "已完成" | "处理中" | "待付款" | "已发货" | "已取消";

export interface Order {
  id: string;
  customer: string;
  product: string;
  amount: number;
  status: OrderStatus;
  time: string;
  createdAt?: string;
}

// -------------------- Category Type --------------------
export type Category = 
  | "全部"
  | "Hoodies"
  | "T-Shirts"
  | "Pants"
  | "Jackets"
  | "Sweaters"
  | "Tops"
  | "Accessories";

// -------------------- Market Type --------------------
export type TargetMarket = "全球" | "北美" | "欧洲" | "日本" | "英国";

// -------------------- Price Range Type --------------------
export type PriceRange = "全部" | "$20-$50" | "$50-$100" | "$100-$200" | "$200+";

// -------------------- Tab Type --------------------
export type AITabType = 
  | "product-selection"
  | "erp-sourcing"
  | "competitor-stores"
  | "competitor-analysis"
  | "product-listing"
  | "keywords"
  | "sales-forecast";

// -------------------- API Response Types --------------------
export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

// -------------------- Image Generation Types --------------------
export interface ImageGenerationRequest {
  prompt: string;
  productName: string;
  category?: string;
}

export interface ImageGenerationResponse {
  success: boolean;
  taskId?: string;
  taskStatus: "processing" | "succeeded" | "failed";
  videoUrl?: string;
  error?: string;
}