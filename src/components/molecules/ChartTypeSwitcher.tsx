import Button from "@/components/atoms/Button";

export type ChartType = "bar" | "line" | "pie";

type ChartTypeSwitcherProps = {
  activeType: ChartType;
  onChange: (type: ChartType) => void;
};

const chartOptions: Array<{ key: ChartType; label: string }> = [
  { key: "bar", label: "Bar" },
  { key: "line", label: "Line" },
  { key: "pie", label: "Pie" },
];

export default function ChartTypeSwitcher({ activeType, onChange }: ChartTypeSwitcherProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {chartOptions.map((option) => (
        <Button
          key={option.key}
          className={activeType === option.key ? "btn--active" : ""}
          onClick={() => onChange(option.key)}
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}
