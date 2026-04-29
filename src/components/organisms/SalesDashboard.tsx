"use client";

import { useEffect, useMemo, useState } from "react";
import SalesChart from "@/components/molecules/SalesChart";
import ChartTypeSwitcher, { ChartType } from "@/components/molecules/ChartTypeSwitcher";
import SalesThresholdInput from "@/components/molecules/SalesThresholdInput";
import SalesKpiCards from "@/components/molecules/SalesKpiCards";
import Card from "@/components/atoms/Card";
import Badge from "@/components/atoms/Badge";
import { SalesRecord } from "@/data/salesData";
import { getSalesData } from "@/services/salesService";

export default function SalesDashboard() {
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState<number>(0);
  const [records, setRecords] = useState<SalesRecord[]>([]);

  useEffect(() => {
    async function loadSalesData() {
      const data = await getSalesData();
      setRecords(data);
    }

    void loadSalesData();
  }, []);

  const filteredData = useMemo(
    () => records.filter((record) => record.sales >= threshold),
    [records, threshold]
  );

  return (
    <section className="min-w-0 space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
        <SalesThresholdInput value={threshold} onChange={setThreshold} />
        <ChartTypeSwitcher activeType={chartType} onChange={setChartType} />
      </div>

      {filteredData.length > 0 ? (
        <>
          <SalesKpiCards data={filteredData} />
          <SalesChart chartType={chartType} data={filteredData} />
          <Card title="Yearly Business Summary">
            <div className="grid gap-3 text-sm text-gray-700 md:grid-cols-3">
            {filteredData.map((item) => (
              <div key={item.year} className="rounded-md border border-gray-200 bg-gray-50 p-3">
                <p className="font-semibold text-gray-900">{item.year}</p>
                <p>Region: {item.region}</p>
                <p>Profit: ${item.profit.toLocaleString()}</p>
                <div className="mt-2">
                  <Badge
                    label="Profit Band"
                    value={item.profit >= 8000 ? "high" : item.profit >= 5000 ? "medium" : "low"}
                  />
                </div>
              </div>
            ))}
            </div>
          </Card>
        </>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-300 bg-white p-6 text-sm text-gray-600">
          No data matches this threshold. Lower it to view chart results.
        </div>
      )}
    </section>
  );
}
