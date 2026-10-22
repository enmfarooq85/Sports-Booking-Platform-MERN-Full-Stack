import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Label } from "@/components/ui/label";

type FormSelectProps = {
  id: string;
  label: string;
  placeholder?: string;

  value: string;
  options: string[];

  onChange: (value: string) => void;

  error?: string;
  touched?: boolean;

  className?: string;
};

export default function SelectComp({
  id,
  label,
  placeholder = "Select an option",
  value,
  options,
  onChange,
  error,
  touched,
  className = "",
}: FormSelectProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold text-black">
        {label}
      </Label>

      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          id={id}
          className={`h-11! w-full rounded-xl border-black/10 bg-white px-3 text-sm text-black shadow-none focus:border-black/40 focus:ring-0 ${className}`}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent className="w-(--anchor-width) rounded-xl border-black/10 bg-white text-black">
          {options.map((option) => (
            <SelectItem
              key={option}
              value={option}
              className="w-full cursor-pointer focus:bg-black/5 focus:text-black"
            >
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {touched && error && (
        <p className="text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}
