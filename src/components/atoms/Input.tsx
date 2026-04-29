type InputProps = {
  value: number;
  onChange: (value: number) => void;
  placeholder?: string;
};

export default function Input({ value, onChange, placeholder }: InputProps) {
  return (
    <input
      type="number"
      min={0}
      value={value}
      placeholder={placeholder}
      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:border-blue-500 focus:outline-none"
      onChange={(event) => onChange(Number(event.target.value) || 0)}
    />
  );
}
