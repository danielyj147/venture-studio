import { Badge } from "@/components/ui/badge";

const statusStyles: Record<string, string> = {
  // Idea statuses
  draft: "bg-muted text-muted-foreground",
  scored: "bg-muted text-foreground",
  validating: "bg-warning/15 text-warning border-warning/30",
  promoted: "bg-revenue/15 text-revenue border-revenue/30",
  // Project statuses
  building: "bg-building/15 text-building border-building/30",
  "pre-launch": "bg-warning/15 text-warning border-warning/30",
  live: "bg-revenue/15 text-revenue border-revenue/30",
  maintenance: "bg-muted text-muted-foreground",
  killed: "bg-cost/15 text-cost border-cost/30",
  // Queue statuses
  pending: "bg-warning/15 text-warning border-warning/30",
  approved: "bg-building/15 text-building border-building/30",
  done: "bg-revenue/15 text-revenue border-revenue/30",
  rejected: "bg-cost/15 text-cost border-cost/30",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge
      variant="outline"
      className={`text-[11px] font-medium ${statusStyles[status] || "bg-muted text-muted-foreground"}`}
    >
      {status}
    </Badge>
  );
}
