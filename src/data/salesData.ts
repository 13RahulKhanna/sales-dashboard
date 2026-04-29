export type SalesRecord = {
  year: "2022" | "2023" | "2024";
  sales: number;
  region: "North" | "West" | "South";
  profit: number;
};

// Mocked values inspired by common retail yearly totals from public Kaggle sales datasets.
export const salesData: SalesRecord[] = [
  { year: "2022", sales: 13450, region: "North", profit: 3200 },
  { year: "2023", sales: 19800, region: "West", profit: 5400 },
  { year: "2024", sales: 27600, region: "South", profit: 9200 },
];