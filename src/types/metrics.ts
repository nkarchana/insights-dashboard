export type Region = "North" | "South" | "East" | "West" | "Central";
export type Program = "Cardiac Care" | "Stroke Care" | "Emergency Response";

export type FacilityMetric = {
  id: string;
  facility: string;
  region: Region;
  program: Program;
  year: number;
  qualityScore: number;
};

export type MetricsPage = {
  items: FacilityMetric[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
};
