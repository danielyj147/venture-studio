import Link from "next/link";
import { getPortfolio, getQueue, getProjects, getIdeas, getEngagements } from "@/lib/data";
import { MetricCard } from "@/components/metric-card";
import { StatusBadge } from "@/components/status-badge";
import { HealthDot } from "@/components/health-dot";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export const dynamic = "force-dynamic";

function fmt(n: number): string {
  return n < 0 ? `-$${Math.abs(n).toFixed(0)}` : `$${n.toFixed(0)}`;
}

export default async function OverviewPage() {
  const [portfolio, queue, projects, ideas, engagements] = await Promise.all([
    getPortfolio(),
    getQueue(),
    getProjects(),
    getIdeas(),
    getEngagements(),
  ]);

  const pending = queue.filter((q) => q.status === "pending");
  const budgetLeft = portfolio.budget.total - portfolio.budget.spent;

  // Combine projects and ideas for the table
  const allItems = [
    ...projects.map((p) => ({
      id: p.id,
      name: p.name,
      description: p.product.one_liner,
      status: p.status,
      health: p.health,
      score: null as number | null,
      mrr: p.metrics.mrr,
      costs: p.metrics.costs_monthly,
      profit: p.metrics.mrr - p.metrics.costs_monthly,
      paidUsers: p.metrics.paid_users,
      freeUsers: p.metrics.free_users,
      updated: p.updated_at,
      type: "project" as const,
    })),
    ...ideas
      .filter((i) => i.status !== "promoted" && i.status !== "killed")
      .map((i) => ({
        id: i.id,
        name: i.name,
        description: i.product.one_liner,
        status: i.status,
        health: "green",
        score: i.scoring?.total ?? null,
        mrr: 0,
        costs: 0,
        profit: 0,
        paidUsers: 0,
        freeUsers: 0,
        updated: i.updated_at,
        type: "idea" as const,
      })),
  ].sort((a, b) => b.mrr - a.mrr);

  // Engagement last 7 days
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  const recentEngagements = engagements.filter(
    (e) => new Date(e.post_date) >= sevenDaysAgo
  );
  const engagementSummary = {
    posts: recentEngagements.length,
    impressions: recentEngagements.reduce((s, e) => s + e.impressions, 0),
    clicks: recentEngagements.reduce((s, e) => s + e.clicks, 0),
    signups: recentEngagements.reduce((s, e) => s + e.signups, 0),
    conversions: recentEngagements.reduce((s, e) => s + e.conversions, 0),
  };

  // Alerts
  const alerts: { message: string; type: "warning" | "error" }[] = [];
  const highPending = pending.filter((q) => q.priority === "high");
  if (highPending.length > 0) {
    alerts.push({
      message: `${highPending.length} HIGH priority action${highPending.length > 1 ? "s" : ""} pending`,
      type: "warning",
    });
  }
  for (const p of projects) {
    if (p.health === "red") {
      alerts.push({ message: `${p.name} health is RED`, type: "error" });
    }
    if (p.kill_criteria?.should_kill) {
      alerts.push({
        message: `${p.name} has tripped kill criteria`,
        type: "error",
      });
    }
  }

  return (
    <div className="max-w-6xl">
      <h1 className="text-lg font-semibold mb-6">Overview</h1>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
        <MetricCard
          label="MRR"
          value={fmt(portfolio.totals.mrr)}
          color="revenue"
        />
        <MetricCard
          label="Costs"
          value={fmt(portfolio.totals.costs)}
          color="cost"
        />
        <MetricCard
          label="Profit"
          value={fmt(portfolio.totals.profit)}
          color={portfolio.totals.profit >= 0 ? "revenue" : "cost"}
        />
        <MetricCard
          label="Paid Users"
          value={String(portfolio.totals.paid_users)}
        />
        <MetricCard
          label="Active"
          value={String(portfolio.totals.active_projects)}
          subValue={`${portfolio.totals.ideas_in_pipeline} ideas`}
        />
        <MetricCard
          label="Budget"
          value={fmt(budgetLeft)}
          subValue={`of ${fmt(portfolio.budget.total)}`}
          color={budgetLeft < 20 ? "warning" : "default"}
        />
        <Link href="/queue">
          <MetricCard
            label="Pending"
            value={String(pending.length)}
            color={pending.length > 0 ? "warning" : "default"}
          />
        </Link>
      </div>

      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="mb-6 space-y-2">
          {alerts.map((alert, i) => (
            <div
              key={i}
              className={`px-4 py-2.5 rounded-md text-sm border ${
                alert.type === "error"
                  ? "bg-cost/10 text-cost border-cost/20"
                  : "bg-warning/10 text-warning border-warning/20"
              }`}
            >
              {alert.message}
            </div>
          ))}
        </div>
      )}

      {/* Projects Table */}
      <div className="mb-6">
        <h2 className="text-sm font-medium text-muted-foreground mb-3">
          Projects & Ideas
        </h2>
        {allItems.length === 0 ? (
          <div className="border border-surface-border rounded-lg p-8 text-center text-muted-foreground text-sm">
            No projects yet. Start an Ideation session to add ideas.
          </div>
        ) : (
          <div className="border border-surface-border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-surface-border hover:bg-transparent">
                  <TableHead className="w-8"></TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right font-mono">Score</TableHead>
                  <TableHead className="text-right font-mono">MRR</TableHead>
                  <TableHead className="text-right font-mono">Costs</TableHead>
                  <TableHead className="text-right font-mono">Profit</TableHead>
                  <TableHead className="text-right font-mono">Users</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allItems.map((item) => (
                  <TableRow
                    key={item.id}
                    className="border-surface-border hover:bg-card/50 cursor-pointer"
                  >
                    <TableCell>
                      <HealthDot health={item.health} />
                    </TableCell>
                    <TableCell>
                      <div>
                        <span className="font-medium text-sm">{item.name}</span>
                        {item.description && (
                          <p className="text-xs text-muted-foreground truncate max-w-xs">
                            {item.description}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={item.status} />
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {item.score !== null ? item.score : "—"}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm text-revenue">
                      {item.mrr > 0 ? fmt(item.mrr) : "—"}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm text-cost">
                      {item.costs > 0 ? fmt(item.costs) : "—"}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {item.mrr > 0 || item.costs > 0 ? fmt(item.profit) : "—"}
                    </TableCell>
                    <TableCell className="text-right font-mono text-sm">
                      {item.paidUsers > 0 || item.freeUsers > 0
                        ? `${item.paidUsers}/${item.freeUsers}`
                        : "—"}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      {/* Engagement Summary (7d) */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-3">
          Engagement — Last 7 Days
        </h2>
        {engagementSummary.posts === 0 ? (
          <div className="border border-surface-border rounded-lg p-8 text-center text-muted-foreground text-sm">
            No engagement posts yet.
          </div>
        ) : (
          <div className="grid grid-cols-5 gap-3">
            <MetricCard label="Posts" value={String(engagementSummary.posts)} />
            <MetricCard label="Impressions" value={String(engagementSummary.impressions)} />
            <MetricCard label="Clicks" value={String(engagementSummary.clicks)} />
            <MetricCard label="Signups" value={String(engagementSummary.signups)} />
            <MetricCard label="Conversions" value={String(engagementSummary.conversions)} color="revenue" />
          </div>
        )}
      </div>
    </div>
  );
}
