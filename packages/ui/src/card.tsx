import { type ReactNode } from "react";

interface CardProps {
  title: string;
  description?: string;
  children?: ReactNode;
  className?: string;
}

export default function Card({ title, description, children, className }: CardProps) {
  return (
    <div className={`p-5 rounded-lg shadow-sm border bg-white dark:bg-slate-900 ${className ?? ""}`}>
      <h3 className="text-lg font-semibold">{title}</h3>
      {description ? <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p> : null}
      {children}
    </div>
  );
}

