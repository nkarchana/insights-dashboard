import { METRICS } from "@/data/generate";
import type { MetricsPage } from "@/types/metrics";

const DEFAULT_PAGE_SIZE = 10;
const MAX_PAGE_SIZE = 50;

function toPositiveInt(value: number, fallback: number): number {
  return Number.isInteger(value) && value > 0 ? value : fallback;
}

export function queryMetrics(
  options: { page?: number; pageSize?: number } = {},
): MetricsPage {
  const pageSize = Math.min(
    toPositiveInt(options.pageSize ?? DEFAULT_PAGE_SIZE, DEFAULT_PAGE_SIZE),
    MAX_PAGE_SIZE,
  );
  const total = METRICS.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(toPositiveInt(options.page ?? 1, 1), totalPages);
  const start = (page - 1) * pageSize;

  return {
    items: METRICS.slice(start, start + pageSize),
    page,
    pageSize,
    total,
    totalPages,
  };
}
