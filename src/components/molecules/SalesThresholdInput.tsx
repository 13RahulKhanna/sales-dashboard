import Input from "@/components/atoms/Input";

type SalesThresholdInputProps = {
  value: number;
  onChange: (value: number) => void;
};

export default function SalesThresholdInput({ value, onChange }: SalesThresholdInputProps) {
  return (
    <div className="space-y-2">
      <label htmlFor="threshold" className="text-sm font-medium text-gray-700">
        Minimum sales threshold
      </label>
      <Input value={value} onChange={onChange} placeholder="Example: 180000" />
    </div>
  );
}
