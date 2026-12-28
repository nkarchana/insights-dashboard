import { formatScore } from "./format";

describe("formatScore", () => {
  it("shows one decimal place and a percent sign", () => {
    expect(formatScore(92)).toBe("92.0%");
  });

  it("rounds to one decimal place", () => {
    expect(formatScore(87.66)).toBe("87.7%");
  });
});
