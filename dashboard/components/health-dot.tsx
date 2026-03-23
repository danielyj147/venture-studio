const dotColors: Record<string, string> = {
  green: "bg-revenue",
  yellow: "bg-warning",
  red: "bg-cost",
};

export function HealthDot({ health }: { health: string }) {
  return (
    <span
      className={`inline-block w-2 h-2 rounded-full ${dotColors[health] || "bg-muted"}`}
      title={health}
    />
  );
}
