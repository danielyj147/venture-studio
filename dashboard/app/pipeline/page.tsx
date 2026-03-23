import Link from "next/link";
import { getProjects, getIdeas, getGraveyard } from "@/lib/data";
import { HealthDot } from "@/components/health-dot";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export const dynamic = "force-dynamic";

interface PipelineCard {
  id: string;
  name: string;
  score?: number | null;
  mrr?: number;
  health: string;
  type: "idea" | "project";
}

const columns = [
  { key: "idea", label: "Idea" },
  { key: "validating", label: "Validating" },
  { key: "building", label: "Building" },
  { key: "live", label: "Live" },
  { key: "maintenance", label: "Maintenance" },
] as const;

function fmt(n: number): string {
  return `$${n.toFixed(0)}`;
}

export default async function PipelinePage() {
  const [projects, ideas, graveyard] = await Promise.all([
    getProjects(),
    getIdeas(),
    getGraveyard(),
  ]);

  // Map items to pipeline columns
  const buckets: Record<string, PipelineCard[]> = {
    idea: [],
    validating: [],
    building: [],
    live: [],
    maintenance: [],
  };

  for (const idea of ideas) {
    if (idea.status === "promoted" || idea.status === "killed") continue;
    const col = idea.status === "validating" ? "validating" : "idea";
    buckets[col].push({
      id: idea.id,
      name: idea.name,
      score: idea.scoring?.total ?? null,
      health: "green",
      type: "idea",
    });
  }

  for (const project of projects) {
    const col = ["building", "pre-launch"].includes(project.status)
      ? "building"
      : project.status === "live"
        ? "live"
        : project.status === "maintenance"
          ? "maintenance"
          : null;
    if (col) {
      buckets[col].push({
        id: project.id,
        name: project.name,
        mrr: project.metrics.mrr,
        health: project.health,
        type: "project",
      });
    }
  }

  const isEmpty = Object.values(buckets).every((b) => b.length === 0);

  return (
    <div className="max-w-6xl">
      <h1 className="text-lg font-semibold mb-6">Pipeline</h1>

      {isEmpty ? (
        <div className="border border-surface-border rounded-lg p-8 text-center text-muted-foreground text-sm">
          Pipeline is empty. Start an Ideation session to add ideas.
        </div>
      ) : (
        <div className="grid grid-cols-5 gap-3">
          {columns.map((col) => (
            <div key={col.key}>
              <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 px-1">
                {col.label}
                {buckets[col.key].length > 0 && (
                  <span className="ml-1 text-foreground">
                    ({buckets[col.key].length})
                  </span>
                )}
              </h3>
              <div className="space-y-2 min-h-[200px]">
                {buckets[col.key].map((card) => (
                  <Link
                    key={card.id}
                    href={
                      card.type === "project"
                        ? `/project/${card.id}`
                        : "#"
                    }
                    className="block border border-surface-border rounded-lg p-3 hover:bg-card/50 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <HealthDot health={card.health} />
                      <span className="text-sm font-medium truncate">
                        {card.name}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">
                      {card.score != null && <span>Score: {card.score}</span>}
                      {card.mrr != null && card.mrr > 0 && (
                        <span className="text-revenue">
                          MRR: {fmt(card.mrr)}
                        </span>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Graveyard */}
      {graveyard.length > 0 && (
        <div className="mt-8">
          <Collapsible>
            <CollapsibleTrigger className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Graveyard ({graveyard.length}) ▾
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-3 space-y-2">
              {graveyard.map((p) => (
                <div
                  key={p.id}
                  className="border border-surface-border rounded-lg p-3 opacity-60"
                >
                  <div className="flex items-center gap-2">
                    <HealthDot health="red" />
                    <span className="text-sm font-medium">{p.name}</span>
                    <span className="text-xs text-muted-foreground ml-auto">
                      {p.updated_at?.slice(0, 10)}
                    </span>
                  </div>
                </div>
              ))}
            </CollapsibleContent>
          </Collapsible>
        </div>
      )}
    </div>
  );
}
