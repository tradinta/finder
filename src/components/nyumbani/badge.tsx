import type { LucideIcon } from 'lucide-react';
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "primary" | "success" | "warning" | "danger" | "outline";
  icon?: LucideIcon;
  className?: string;
}

export const Badge = ({ children, variant = "primary", icon: Icon, className }: BadgeProps) => {
  const styles = {
    primary: "bg-indigo-50 text-indigo-600",
    success: "bg-emerald-50 text-emerald-600",
    warning: "bg-orange-50 text-orange-600",
    danger: "bg-rose-50 text-rose-600",
    outline: "border border-slate-100 text-slate-500 bg-white"
  };
  return (
    <span className={cn(
      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-tight shadow-sm",
      styles[variant],
      className
    )}>
      {Icon && <Icon size={12} />}
      {children}
    </span>
  );
};
