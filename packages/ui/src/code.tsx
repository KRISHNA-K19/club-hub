import { type ReactNode } from "react";

interface CodeProps {
  children: ReactNode;
  className?: string;
}

export default function Code({ children, className }: CodeProps) {
  return <code className={`rounded bg-slate-100 px-1 py-0.5 text-sm ${className ?? ""}`}>{children}</code>;
}

