import { queryMetrics } from "./metrics";

describe("queryMetrics", () => {
  it("returns the first page of 10 rows by default", () => {
    const result = queryMetrics();
    expect(result.page).toBe(1);
    expect(result.items).toHaveLength(10);
  });

  it("returns different rows on different pages", () => {
    const first = queryMetrics({ page: 1 });
    const second = queryMetrics({ page: 2 });
    expect(second.items[0]?.id).not.toBe(first.items[0]?.id);
  });

  it("clamps the page to the last page", () => {
    const result = queryMetrics({ page: 9999 });
    expect(result.page).toBe(result.totalPages);
  });

  it("falls back to defaults for invalid values", () => {
    const result = queryMetrics({ page: Number.NaN, pageSize: -5 });
    expect(result.page).toBe(1);
    expect(result.pageSize).toBe(10);
  });

  it("caps the page size at 50", () => {
    expect(queryMetrics({ pageSize: 1000 }).pageSize).toBe(50);
  });
});
