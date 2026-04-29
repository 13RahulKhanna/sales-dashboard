import { salesData, SalesRecord } from "@/data/salesData";

export async function getSalesData(): Promise<SalesRecord[]> {
  try {
    const response = await fetch("/api/sales", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("API returned non-success status.");
    }

    const payload = (await response.json()) as SalesRecord[] | { data: SalesRecord[] };
    return Array.isArray(payload) ? payload : payload.data;
  } catch {
    // Fallback to local mock data when API is unavailable.
    return salesData;
  }
}
