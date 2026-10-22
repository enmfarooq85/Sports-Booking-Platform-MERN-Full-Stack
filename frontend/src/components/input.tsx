import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AuthInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  touched?: boolean;
  icon?: React.ReactNode;
}

export default function InputComp({
  label,
  error,
  touched,
  icon,
  type = "text",
  id,
  ...props
}: AuthInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === "password";
  const inputType = isPassword && showPassword ? "text" : type;

  const hasError = Boolean(touched && error);

  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="text-sm font-semibold text-[#111]">
        {label}
      </Label>

      {/* Input */}
      <div className="relative">
        {icon && (
          <div className="pointer-events-none absolute top-1/2 left-4 z-10 -translate-y-1/2 text-black/35">
            {icon}
          </div>
        )}

        <Input
          {...props}
          id={id}
          type={inputType}
          className={`h-13 rounded-xl border bg-white text-sm text-[#111] shadow-none transition-all placeholder:text-black/30 focus-visible:ring-0 focus-visible:ring-offset-0 ${icon ? "pl-11" : ""} ${isPassword ? "pr-11" : ""} ${
            hasError
              ? "border-black/10 focus:border-black/40"
              : "border-black/10 focus:border-black/40"
          } `}
        />

        {/* Password toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-4 -translate-y-1/2 text-black/30 transition-colors hover:text-black"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>

      {/* Error */}
      {hasError && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
