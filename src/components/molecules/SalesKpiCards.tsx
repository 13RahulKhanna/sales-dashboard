import Card from "@/components/atoms/Card";
import Badge from "@/components/atoms/Badge";
import { SalesRecord } from "@/data/salesData";

type SalesKpiCardsProps = {
  data: SalesRecord[];
};

export default function SalesKpiCards({ data }: SalesKpiCardsProps) {
  const totalSales = data.reduce((sum, item) => sum + item.sales, 0);
  const totalProfit = data.reduce((sum, item) => sum + item.profit, 0);
  const maxYear = data.reduce((prev, current) => (current.sales > prev.sales ? current : prev), data[0]);
  const marginPercent = totalSales > 0 ? (totalProfit / totalSales) * 100 : 0;
  const marginLevel = marginPercent >= 30 ? "high" : marginPercent >= 20 ? "medium" : "low";

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card title="Total Sales">
        <p className="text-2xl font-bold text-gray-900">${totalSales.toLocaleString()}</p>
      </Card>
      <Card title="Top Year">
        <p className="text-2xl font-bold text-gray-900">
          {maxYear.year} (${maxYear.sales.toLocaleString()})
        </p>
      </Card>
      <Card title="Total Profit">
        <p className="text-2xl font-bold text-gray-900">${totalProfit.toLocaleString()}</p>
        <div className="mt-3">
          <Badge label="Margin Health" value={marginLevel} />
        </div>
      </Card>
    </div>
  );
}
