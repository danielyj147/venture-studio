import { notFound } from "next/navigation";
import { getProject, getProjectEngagements } from "@/lib/data";
import { MetricCard } from "@/components/metric-card";
import { StatusBadge } from "@/components/status-badge";
import { HealthDot } from "@/components/health-dot";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

function pct(n: number): string {
  return `${(n * 100).toFixed(1)}%`;
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProject(id);
  if (!project) notFound();

  const engagements = await getProjectEngagements(id);
  const profit = project.metrics.mrr - project.metrics.costs_monthly;

  return (
    <div className="max-w-5xl">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <HealthDot health={project.health} />
        <h1 className="text-lg font-semibold">{project.name}</h1>
        <StatusBadge status={project.status} />
        {project.launch_date && (
          <span className="text-xs text-muted-foreground">
            Launched {project.launch_date}
          </span>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-muted-foreground mb-6">
        {project.product.one_liner}
      </p>

      {/* Metric Row */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
        <MetricCard label="MRR" value={fmt(project.metrics.mrr)} color="revenue" />
        <MetricCard label="Costs" value={fmt(project.metrics.costs_monthly)} color="cost" />
        <MetricCard label="Profit" value={fmt(profit)} color={profit >= 0 ? "revenue" : "cost"} />
        <MetricCard label="Paid" value={String(project.metrics.paid_users)} />
        <MetricCard label="Free" value={String(project.metrics.free_users)} />
        <MetricCard label="Conv. Rate" value={pct(project.metrics.conversion_rate)} />
      </div>

      {/* Tabs */}
      <Tabs defaultValue="status">
        <TabsList className="bg-card border border-surface-border">
          <TabsTrigger value="status">Status</TabsTrigger>
          <TabsTrigger value="financials">Financials</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Status Tab */}
        <TabsContent value="status" className="mt-4">
          {project.sprint ? (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium mb-2">Sprint Objective</h3>
                <p className="text-sm text-muted-foreground">
                  {project.sprint.objective}
                </p>
              </div>
              {project.sprint.tasks.length > 0 && (
                <div>
                  <h3 className="text-sm font-medium mb-2">Tasks</h3>
                  <div className="space-y-1">
                    {project.sprint.tasks.map((task, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-sm py-1"
                      >
                        <span
                          className={
                            task.done
                              ? "text-revenue"
                              : "text-muted-foreground"
                          }
                        >
                          {task.done ? "✓" : "○"}
                        </span>
                        <span
                          className={task.done ? "line-through text-muted-foreground" : ""}
                        >
                          {task.task}
                        </span>
                        <span className="text-xs text-muted-foreground ml-auto">
                          {task.size}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">No sprint data.</p>
          )}
        </TabsContent>

        {/* Financials Tab */}
        <TabsContent value="financials" className="mt-4">
          <div className="space-y-4">
            <div className="grid grid-cols-4 gap-3">
              <MetricCard label="Total Revenue" value={fmt(project.financials.total_revenue)} color="revenue" />
              <MetricCard label="Total Costs" value={fmt(project.financials.total_costs)} color="cost" />
              <MetricCard label="Total Profit" value={fmt(project.financials.total_profit)} color={project.financials.total_profit >= 0 ? "revenue" : "cost"} />
              <MetricCard label="Gross Margin" value={project.metrics.gross_margin != null ? pct(project.metrics.gross_margin) : "—"} />
            </div>
            {project.financials.monthly.length > 0 ? (
              <div className="border border-surface-border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="border-surface-border">
                      <TableHead>Month</TableHead>
                      <TableHead className="text-right font-mono">Revenue</TableHead>
                      <TableHead className="text-right font-mono">Costs</TableHead>
                      <TableHead className="text-right font-mono">Paid</TableHead>
                      <TableHead className="text-right font-mono">Free</TableHead>
                      <TableHead className="text-right font-mono">Churn</TableHead>
                      <TableHead className="text-right font-mono">New</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {project.financials.monthly.map((m) => (
                      <TableRow key={m.month} className="border-surface-border">
                        <TableCell className="font-mono text-sm">{m.month}</TableCell>
                        <TableCell className="text-right font-mono text-sm text-revenue">{fmt(m.revenue)}</TableCell>
                        <TableCell className="text-right font-mono text-sm text-cost">{fmt(m.costs)}</TableCell>
                        <TableCell className="text-right font-mono text-sm">{m.paid_users}</TableCell>
                        <TableCell className="text-right font-mono text-sm">{m.free_users}</TableCell>
                        <TableCell className="text-right font-mono text-sm">{m.churn_count}</TableCell>
                        <TableCell className="text-right font-mono text-sm">{m.new_signups}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No monthly data yet.</p>
            )}
          </div>
        </TabsContent>

        {/* Engagement Tab */}
        <TabsContent value="engagement" className="mt-4">
          {engagements.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No engagement posts for this project.
            </p>
          ) : (
            <div className="border border-surface-border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-surface-border">
                    <TableHead>Date</TableHead>
                    <TableHead>Platform</TableHead>
                    <TableHead>Target</TableHead>
                    <TableHead className="text-right font-mono">Clicks</TableHead>
                    <TableHead className="text-right font-mono">Signups</TableHead>
                    <TableHead className="text-right font-mono">Conv</TableHead>
                    <TableHead className="text-right font-mono">Revenue</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {engagements.map((e) => (
                    <TableRow key={e.id} className="border-surface-border">
                      <TableCell className="font-mono text-sm">{e.post_date}</TableCell>
                      <TableCell className="text-sm">{e.platform}</TableCell>
                      <TableCell className="text-sm">{e.subreddit_or_target}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{e.clicks}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{e.signups}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{e.conversions}</TableCell>
                      <TableCell className="text-right font-mono text-sm text-revenue">
                        {e.revenue_attributed > 0 ? fmt(e.revenue_attributed) : "—"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="mt-4">
          <div className="space-y-4">
            {/* Links */}
            <div className="space-y-2">
              {project.product.repo_url && (
                <div className="text-sm">
                  <span className="text-muted-foreground">Repo: </span>
                  <a href={project.product.repo_url} target="_blank" rel="noopener noreferrer" className="text-building hover:underline">
                    {project.product.repo_url}
                  </a>
                </div>
              )}
              {project.product.live_url && (
                <div className="text-sm">
                  <span className="text-muted-foreground">Live: </span>
                  <a href={project.product.live_url} target="_blank" rel="noopener noreferrer" className="text-revenue hover:underline">
                    {project.product.live_url}
                  </a>
                </div>
              )}
            </div>

            {/* Kill Criteria */}
            {project.kill_criteria && (
              <div>
                <h3 className="text-sm font-medium mb-2">Kill Criteria</h3>
                <div className="space-y-1">
                  {Object.entries(project.kill_criteria)
                    .filter(([key]) => key !== "should_kill")
                    .map(([key, val]) => (
                      <div key={key} className="flex items-center gap-2 text-sm">
                        <span className={val ? "text-cost" : "text-revenue"}>
                          {val ? "✗" : "✓"}
                        </span>
                        <span className={val ? "text-cost" : "text-muted-foreground"}>
                          {key.replace(/_/g, " ")}
                        </span>
                      </div>
                    ))}
                </div>
                {project.kill_criteria.should_kill && (
                  <div className="mt-2 px-3 py-2 bg-cost/10 text-cost text-sm rounded border border-cost/20">
                    Kill criteria tripped — review needed
                  </div>
                )}
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
