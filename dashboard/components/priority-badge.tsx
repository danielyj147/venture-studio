import { Badge } from "@/components/ui/badge";

const priorityStyles: Record<string, string> = {
  high: "bg-cost/15 text-cost border-cost/30",
  medium: "bg-warning/15 text-warning border-warning/30",
  low: "bg-muted text-muted-foreground",
};

export function PriorityBadge({ priority }: { priority: string }) {
  return (
    <Badge
      variant="outline"
      className={`text-[11px] font-medium uppercase ${priorityStyles[priority] || ""}`}
    >
      {priority}
    </Badge>
  );
}
