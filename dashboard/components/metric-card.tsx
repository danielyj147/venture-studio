import { Card, CardContent } from "@/components/ui/card";

interface MetricCardProps {
  label: string;
  value: string;
  subValue?: string;
  color?: "default" | "revenue" | "cost" | "warning" | "building";
  href?: string;
}

const colorMap = {
  default: "text-foreground",
  revenue: "text-revenue",
  cost: "text-cost",
  warning: "text-warning",
  building: "text-building",
};

export function MetricCard({
  label,
  value,
  subValue,
  color = "default",
}: MetricCardProps) {
  return (
    <Card className="bg-card border-surface-border">
      <CardContent className="pt-4 pb-3 px-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
          {label}
        </p>
        <p className={`text-2xl font-mono font-semibold ${colorMap[color]}`}>
          {value}
        </p>
        {subValue && (
          <p className="text-xs text-muted-foreground mt-0.5">{subValue}</p>
        )}
      </CardContent>
    </Card>
  );
}
