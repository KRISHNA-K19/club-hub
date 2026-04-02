"use client";

import { ReactNode } from "react";
import { cn } from "@repo/utils";

interface ButtonProps {
  children: ReactNode;
  className?: string;
  variant?: "default" | "outline" | "ghost";
}

const variantClass = {
  default: "bg-blue-600 text-white hover:bg-blue-500",
  outline: "border border-blue-500 text-blue-500 hover:bg-blue-50",
  ghost: "bg-transparent text-blue-600 hover:bg-blue-100",
};

export default function Button({ children, className, variant = "default" }: ButtonProps) {
  return (
    <button className={cn("px-4 py-2 rounded transition", variantClass[variant], className)}>
      {children}
    </button>
  );
}

