import type { FacilityMetric, Program, Region } from "@/types/metrics";

const REGIONS: readonly Region[] = [
  "North",
  "South",
  "East",
  "West",
  "Central",
];
const PROGRAMS: readonly Program[] = [
  "Cardiac Care",
  "Stroke Care",
  "Emergency Response",
];
const YEARS = [2021, 2022, 2023, 2024, 2025] as const;
const FACILITY_COUNT = 40;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(items: readonly T[], random: number): T {
  const item = items[Math.floor(random * items.length)];
  if (item === undefined) throw new Error("Cannot pick from an empty list");
  return item;
}

export function generateMetrics(seed = 42): FacilityMetric[] {
  const random = mulberry32(seed);
  const rows: FacilityMetric[] = [];

  for (let i = 1; i <= FACILITY_COUNT; i++) {
    const facility = `Facility ${String(i).padStart(2, "0")}`;
    const region = pick(REGIONS, random());
    const program = pick(PROGRAMS, random());
    const base = 60 + random() * 25;
    const yearlyGain = random() * 2.5;

    YEARS.forEach((year, index) => {
      const noise = (random() - 0.5) * 6;
      const score = Math.min(
        100,
        Math.max(0, base + yearlyGain * index + noise),
      );
      rows.push({
        id: `${i}-${year}`,
        facility,
        region,
        program,
        year,
        qualityScore: Math.round(score * 10) / 10,
      });
    });
  }
  return rows;
}

export const METRICS = generateMetrics();
