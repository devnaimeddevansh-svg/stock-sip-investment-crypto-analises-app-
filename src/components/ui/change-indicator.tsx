import { cn, formatPercent } from "@/lib/utils";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";

interface ChangeIndicatorProps {
  value: number;
  showIcon?: boolean;
  className?: string;
}

export function ChangeIndicator({
  value,
  showIcon = true,
  className,
}: ChangeIndicatorProps) {
  const isPositive = value > 0;
  const isNeutral = value === 0;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-sm font-medium",
        isNeutral
          ? "text-muted-foreground"
          : isPositive
            ? "text-emerald-400"
            : "text-red-400",
        className
      )}
    >
      {showIcon &&
        (isNeutral ? (
          <Minus className="h-3.5 w-3.5" aria-hidden />
        ) : isPositive ? (
          <TrendingUp className="h-3.5 w-3.5" aria-hidden />
        ) : (
          <TrendingDown className="h-3.5 w-3.5" aria-hidden />
        ))}
      <span>{formatPercent(value)}</span>
    </span>
  );
}
