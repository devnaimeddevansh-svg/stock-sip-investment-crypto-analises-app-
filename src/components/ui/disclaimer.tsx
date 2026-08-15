import { cn } from "@/lib/utils";
import { AlertTriangle, Info } from "lucide-react";

interface DisclaimerBannerProps {
  variant?: "info" | "warning";
  className?: string;
  children?: React.ReactNode;
}

export function DisclaimerBanner({
  variant = "info",
  className,
  children,
}: DisclaimerBannerProps) {
  const Icon = variant === "warning" ? AlertTriangle : Info;
  return (
    <div
      className={cn(
        "flex gap-3 rounded-lg border px-4 py-3 text-sm",
        variant === "warning"
          ? "border-amber-500/30 bg-amber-500/10 text-amber-200"
          : "border-border bg-muted/50 text-muted-foreground",
        className
      )}
      role="note"
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
      <p>
        {children ??
          "This platform provides financial information for research purposes only. It is not investment advice. Past performance does not guarantee future results."}
      </p>
    </div>
  );
}

export function DataFreshnessIndicator({
  asOf,
  isMock,
  source,
}: {
  asOf?: Date | string;
  isMock?: boolean;
  source?: string;
}) {
  const date = asOf ? new Date(asOf) : new Date();
  return (
    <span className="text-xs text-muted-foreground">
      {isMock && (
        <span className="mr-2 rounded bg-amber-500/20 px-1.5 py-0.5 text-amber-400">
          Simulated data
        </span>
      )}
      Updated {date.toLocaleString()} {source && `· ${source}`}
    </span>
  );
}
