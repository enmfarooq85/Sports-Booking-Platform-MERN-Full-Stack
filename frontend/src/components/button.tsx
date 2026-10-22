import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { ArrowUpRight, Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;

  isLoading?: boolean;
  loadingText?: string;

  showArrow?: boolean;
  arrowIcon?: ReactNode;

  iconPosition?: "left" | "right";

  buttonClassName?: string;
  iconClassName?: string;
}

export function ButtonComp({
  children,

  isLoading = false,
  loadingText = "Loading...",

  showArrow = true,
  arrowIcon,

  iconPosition = "right",

  buttonClassName,
  iconClassName,

  disabled,

  ...props
}: ActionButtonProps) {
  const isDisabled = disabled || isLoading;

  const icon = arrowIcon ?? <ArrowUpRight size={14} />;

  return (
    <Button
      {...props}
      disabled={isDisabled}
      className={cn(
        "group h-13 w-full cursor-pointer rounded-full bg-black text-white shadow-none transition-colors",
        "disabled:cursor-not-allowed disabled:opacity-40",
        buttonClassName
      )}
    >
      {isLoading ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {loadingText}
        </>
      ) : (
        <>
          {iconPosition === "left" && showArrow && (
            <span
              className={cn(
                "mr-2 flex h-7 w-7 items-center justify-center rounded-full bg-black text-white",
                iconClassName
              )}
            >
              {icon}
            </span>
          )}

          <span>{children}</span>

          {iconPosition === "right" && showArrow && (
            <span
              className={cn(
                "ml-2 flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:rotate-45",
                iconClassName
              )}
            >
              {icon}
            </span>
          )}
        </>
      )}
    </Button>
  );
}

interface ActionLinkProps extends LinkProps {
  children: ReactNode;

  showArrow?: boolean;
  arrowIcon?: ReactNode;

  iconPosition?: "left" | "right";
  iconClassName?: string;
}

export function ButtonLinkComp({
  children,

  showArrow = true,
  arrowIcon,

  iconPosition = "right",
  iconClassName,

  className,

  ...props
}: ActionLinkProps) {
  const icon = arrowIcon ?? <ArrowUpRight size={14} />;

  return (
    <Link
      {...props}
      className={cn(
        "group inline-flex h-13 w-full items-center justify-center rounded-full shadow-none transition-colors",
        className
      )}
    >
      {iconPosition === "left" && showArrow && (
        <span
          className={cn(
            "mr-2 flex h-7 w-7 items-center justify-center rounded-full bg-black text-white",
            iconClassName
          )}
        >
          {icon}
        </span>
      )}

      <span>{children}</span>

      {iconPosition === "right" && showArrow && (
        <span
          className={cn(
            "ml-2 flex h-7 w-7 items-center justify-center rounded-full bg-black text-white transition-transform duration-300 group-hover:rotate-45",
            iconClassName
          )}
        >
          {icon}
        </span>
      )}
    </Link>
  );
}
