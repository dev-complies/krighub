import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, hint, id, ...props }, ref) => {
    const inputId = id || React.useId();
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-medium text-[#181818]"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            "flex h-10 w-full rounded-lg border border-[#E8E6E1] bg-[#FFFFFF] px-3 py-2 text-sm text-[#181818] placeholder:text-[#9A9893] transition-colors focus:border-[#181818] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-[#B91C1C] focus:border-[#B91C1C]",
            className
          )}
          {...props}
        />
        {hint && !error && (
          <p className="text-[11px] text-[#747474]">{hint}</p>
        )}
        {error && <p className="text-[11px] text-[#B91C1C]">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || React.useId();
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-medium text-[#181818]"
          >
            {label}
          </label>
        )}
        <textarea
          id={inputId}
          ref={ref}
          className={cn(
            "flex min-h-[96px] w-full rounded-lg border border-[#E8E6E1] bg-[#FFFFFF] px-3 py-2.5 text-sm text-[#181818] placeholder:text-[#9A9893] transition-colors focus:border-[#181818] focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-[#B91C1C] focus:border-[#B91C1C]",
            className
          )}
          {...props}
        />
        {error && <p className="text-[11px] text-[#B91C1C]">{error}</p>}
      </div>
    );
  }
);
Textarea.displayName = "Textarea";
