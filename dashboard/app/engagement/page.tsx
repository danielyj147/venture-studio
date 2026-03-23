import { getEngagements } from "@/lib/data";
import { MetricCard } from "@/components/metric-card";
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

function rate(numerator: number, denominator: number): string {
  if (denominator === 0) return "—";
  return `${((numerator / denominator) * 100).toFixed(1)}%`;
}

export default async function EngagementPage() {
  const engagements = await getEngagements();

  const totals = engagements.reduce(
    (acc, e) => ({
      posts: acc.posts + 1,
      impressions: acc.impressions + e.impressions,
      clicks: acc.clicks + e.clicks,
      signups: acc.signups + e.signups,
      conversions: acc.conversions + e.conversions,
      revenue: acc.revenue + e.revenue_attributed,
    }),
    { posts: 0, impressions: 0, clicks: 0, signups: 0, conversions: 0, revenue: 0 }
  );

  // Channel breakdown
  const byChannel = new Map<string, typeof totals>();
  for (const e of engagements) {
    const existing = byChannel.get(e.platform) || {
      posts: 0, impressions: 0, clicks: 0, signups: 0, conversions: 0, revenue: 0,
    };
    byChannel.set(e.platform, {
      posts: existing.posts + 1,
      impressions: existing.impressions + e.impressions,
      clicks: existing.clicks + e.clicks,
      signups: existing.signups + e.signups,
      conversions: existing.conversions + e.conversions,
      revenue: existing.revenue + e.revenue_attributed,
    });
  }

  // Recent posts (reverse chronological)
  const recentPosts = [...engagements].sort(
    (a, b) => new Date(b.post_date).getTime() - new Date(a.post_date).getTime()
  );

  return (
    <div className="max-w-5xl">
      <h1 className="text-lg font-semibold mb-6">Engagement</h1>

      {engagements.length === 0 ? (
        <div className="border border-surface-border rounded-lg p-8 text-center text-muted-foreground text-sm">
          No engagement data yet. Start distributing to see metrics here.
        </div>
      ) : (
        <div className="space-y-6">
          {/* Summary */}
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            <MetricCard label="Posts" value={String(totals.posts)} />
            <MetricCard label="Clicks" value={String(totals.clicks)} />
            <MetricCard label="Signups" value={String(totals.signups)} />
            <MetricCard label="Conversions" value={String(totals.conversions)} color="revenue" />
            <MetricCard label="Click→Signup" value={rate(totals.signups, totals.clicks)} />
            <MetricCard label="Signup→Paid" value={rate(totals.conversions, totals.signups)} />
          </div>

          {/* Channel Breakdown */}
          <div>
            <h2 className="text-sm font-medium text-muted-foreground mb-3">
              By Channel
            </h2>
            <div className="border border-surface-border rounded-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow className="border-surface-border">
                    <TableHead>Platform</TableHead>
                    <TableHead className="text-right font-mono">Posts</TableHead>
                    <TableHead className="text-right font-mono">Impressions</TableHead>
                    <TableHead className="text-right font-mono">Clicks</TableHead>
                    <TableHead className="text-right font-mono">Signups</TableHead>
                    <TableHead className="text-right font-mono">Conv</TableHead>
                    <TableHead className="text-right font-mono">Rate</TableHead>
                    <TableHead className="text-right font-mono">Revenue</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Array.from(byChannel.entries()).map(([platform, stats]) => (
                    <TableRow key={platform} className="border-surface-border">
                      <TableCell className="text-sm font-medium capitalize">{platform}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{stats.posts}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{stats.impressions}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{stats.clicks}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{stats.signups}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{stats.conversions}</TableCell>
                      <TableCell className="text-right font-mono text-sm">{rate(stats.conversions, stats.clicks)}</TableCell>
                      <TableCell className="text-right font-mono text-sm text-revenue">{fmt(stats.revenue)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* Recent Posts */}
          <div>
            <h2 className="text-sm font-medium text-muted-foreground mb-3">
              Recent Posts
            </h2>
            <div className="space-y-2">
              {recentPosts.map((e) => (
                <div
                  key={e.id}
                  className="border border-surface-border rounded-lg p-3 flex items-center gap-4"
                >
                  <span className="font-mono text-xs text-muted-foreground w-20 shrink-0">
                    {e.post_date}
                  </span>
                  <span className="text-xs capitalize bg-card px-2 py-0.5 rounded">
                    {e.platform}
                  </span>
                  <span className="text-sm truncate flex-1">
                    {e.subreddit_or_target}
                  </span>
                  <div className="flex gap-4 text-xs font-mono text-muted-foreground shrink-0">
                    <span>{e.clicks} clicks</span>
                    <span>{e.signups} signups</span>
                    <span className="text-revenue">{e.conversions} conv</span>
                  </div>
                  {e.post_url && (
                    <a
                      href={e.post_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-building hover:underline shrink-0"
                    >
                      →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
