"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { SalesRecord } from "@/data/salesData";
import { ChartType } from "@/components/molecules/ChartTypeSwitcher";

type SalesChartProps = {
  chartType: ChartType;
  data: SalesRecord[];
};

const PIE_COLORS = ["#2563eb", "#16a34a", "#7c3aed"];

export default function SalesChart({ chartType, data }: SalesChartProps) {
  return (
    <div className="min-w-0 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      {chartType === "bar" && (
        <div className="h-[360px] min-h-[320px] min-w-0 w-full">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart data={data}>
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="sales" name="Sales" fill="#2563eb" radius={4} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {chartType === "line" && (
        <div className="h-[360px] min-h-[320px] min-w-0 w-full">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <LineChart data={data}>
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" name="Sales" stroke="#16a34a" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {chartType === "pie" && (
        <div className="h-[360px] min-h-[320px] min-w-0 w-full">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <PieChart>
              <Tooltip />
              <Legend />
              <Pie data={data} dataKey="sales" nameKey="year" outerRadius={110}>
                {data.map((entry, index) => (
                  <Cell key={entry.year} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}