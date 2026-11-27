import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "dark";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const base =
      "inline-flex items-center justify-center gap-2 font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]/40 disabled:opacity-50 disabled:pointer-events-none cursor-pointer rounded-lg select-none";

    const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
      primary:
        "bg-[#181818] text-white hover:bg-[#2E2E2E] active:scale-[0.99]",
      secondary:
        "bg-[#FFFFFF] text-[#181818] border border-[#E8E6E1] hover:bg-[#F3F1EC]",
      outline:
        "border border-[#E8E6E1] bg-transparent text-[#181818] hover:bg-[#FFFFFF]",
      ghost:
        "bg-transparent text-[#747474] hover:text-[#181818] hover:bg-[#EFECE6]",
      danger:
        "bg-[#B91C1C] text-white hover:bg-[#991B1B]",
      dark:
        "bg-[#C66A43] text-white hover:bg-[#B25B36]",
    };

    const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
      sm: "h-8 px-3 text-xs",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base",
      icon: "h-9 w-9 p-0",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && (
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
