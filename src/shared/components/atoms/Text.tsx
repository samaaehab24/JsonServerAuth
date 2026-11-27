import React from "react";
import { cn } from "@/lib/cn";

interface TextProp {
  children?: React.ReactNode;
  center?: boolean;
  variant?: "primary" |"secondary"| "main" | "disabled" | "dark"|"navey";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Text({
  children,
  center = false,
  variant = "primary",
  size = "lg",
  className,
}: TextProp) {
  const sizes = {
    sm: "text-sm",
    md: "text-md font-semibold",
    lg: "text-lg font-semibold",
  };
  const variants = {
    primary: "ds-text-alt",
    secondary:"ds-text-alt-200",
    main: "ds-text-main",
    disabled: "ds-text-disabled",
    dark: "ds-text",
    black: "ds-text-black",
    navey:"ds-text-navey",
  };

  return (
    <p
      className={cn(
        sizes[size],
        variants[variant],
        center ? "text-center" : "",
        className,
      )}
    >
      {children}
    </p>
  );
}
