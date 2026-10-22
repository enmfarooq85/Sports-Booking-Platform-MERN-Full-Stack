import { Textarea } from "@/components/ui/textarea";

interface TextareaCompProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  touched?: boolean;
}

export default function TextareaComp({
  label,
  error,
  touched,
  id,
  className = "",
  ...props
}: TextareaCompProps) {
  const hasError = Boolean(touched && error);

  return (
    <div className="space-y-2">
      <div>
        {label && (
          <label htmlFor={id} className="text-sm font-semibold text-[#111]">
            {label}
          </label>
        )}
      </div>

      <Textarea
        {...props}
        id={id}
        className={`min-h-27.5 resize-none rounded-xl border bg-white px-3 py-3 text-sm text-[#111] shadow-none transition-all placeholder:text-black/30 focus-visible:ring-0 focus-visible:ring-offset-0 ${
          hasError
            ? "border-black/10 focus:border-black/40"
            : "border-black/10 focus:border-black/40"
        } ${className} `}
      />

      {hasError && <p className="text-xs font-medium text-red-600">{error}</p>}
    </div>
  );
}
