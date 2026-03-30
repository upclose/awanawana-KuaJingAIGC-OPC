// ============================================
// API 工具函数 - 类型安全的请求处理
// ============================================

import type { APIResponse } from "@/types";

/**
 * 异步获取包装器 - 自动处理错误
 */
export async function tryCatch<T>(
  promise: Promise<T>
): Promise<[T, null] | [null, Error]> {
  try {
    const data = await promise;
    return [data, null];
  } catch (error) {
    return [null, error instanceof Error ? error : new Error(String(error))];
  }
}

/**
 * 创建标准化的 API 响应
 */
export function createResponse<T>(
  data: T,
  success = true,
  error?: string
): APIResponse<T> {
  if (success) {
    return { success: true, data };
  }
  return { success: false, error };
}

/**
 * 分页响应工厂
 */
export function createPaginatedResponse<T>(
  items: T[],
  total: number,
  page: number,
  pageSize: number
) {
  return {
    items,
    total,
    page,
    pageSize,
    hasMore: page * pageSize < total,
  };
}

/**
 * 验证必填字段
 */
export function validateRequired<
  T extends Record<string, unknown>,
  K extends keyof T
>(
  obj: T,
  fields: K[]
): { valid: boolean; missing: K[] } {
  const missing = fields.filter((field) => !obj[field]);
  return {
    valid: missing.length === 0,
    missing,
  };
}

/**
 * 延迟函数 - 用于模拟请求
 */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * 格式化日期
 */
export function formatDate(date: Date | string): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return d.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
}

/**
 * 格式化货币
 */
export function formatCurrency(amount: number, currency = "CNY"): string {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency,
  }).format(amount);
}

/**
 * 生成分页元数据
 */
export function getPaginationMeta(
  total: number,
  page: number,
  pageSize: number
) {
  const totalPages = Math.ceil(total / pageSize);
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  return {
    total,
    page,
    pageSize,
    totalPages,
    hasNextPage,
    hasPrevPage,
  };
}

/**
 * 清理字符串输入 - 防止 XSS
 */
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, 1000); // 限制长度
}

/**
 * slug 生成器
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}