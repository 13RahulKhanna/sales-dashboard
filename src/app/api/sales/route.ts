import { NextResponse } from "next/server";
import { salesData } from "@/data/salesData";

export async function GET() {
  try {
    const externalResponse = await fetch("https://dummyjson.com/products?limit=90", {
      cache: "no-store",
    });

    if (!externalResponse.ok) {
      throw new Error("Failed to fetch dummyjson products.");
    }

    const payload = (await externalResponse.json()) as {
      products: Array<{ price: number; stock: number; rating: number }>;
    };

    const products = payload.products;
    const buckets = [
      { year: "2022" as const, region: "North" as const, items: products.slice(0, 30) },
      { year: "2023" as const, region: "West" as const, items: products.slice(30, 60) },
      { year: "2024" as const, region: "South" as const, items: products.slice(60, 90) },
    ];

    const mapped = buckets.map((bucket) => {
      const sales = Math.round(
        bucket.items.reduce((sum, item) => sum + item.price * Math.max(item.stock, 1), 0)
      );
      const profit = Math.round(
        bucket.items.reduce((sum, item) => sum + item.price * Math.max(item.rating / 12, 0.08), 0)
      );

      return {
        year: bucket.year,
        region: bucket.region,
        sales,
        profit,
      };
    });

    return NextResponse.json(mapped, { status: 200 });
  } catch {
    return NextResponse.json(salesData, { status: 200 });
  }
}
