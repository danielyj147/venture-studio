"use client";

import { useState } from "react";
import type { QueueItem } from "@/lib/types";
import { PriorityBadge } from "@/components/priority-badge";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

function QueueCard({
  item,
  onAction,
}: {
  item: QueueItem;
  onAction?: (id: string, status: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-surface-border rounded-lg p-4">
      <div
        className="flex items-start justify-between cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <PriorityBadge priority={item.priority} />
            <span className="text-xs text-muted-foreground">{item.project}</span>
            <span className="text-xs text-muted-foreground">
              ~{item.estimated_minutes}min
            </span>
          </div>
          <h3 className="text-sm font-medium">{item.title}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">{item.what}</p>
        </div>
        <span className="text-muted-foreground text-xs ml-2">
          {expanded ? "▲" : "▼"}
        </span>
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t border-surface-border space-y-3">
          {item.content && (
            <div>
              <p className="text-xs text-muted-foreground mb-1">Content:</p>
              <pre className="text-xs bg-background p-3 rounded border border-surface-border font-mono whitespace-pre-wrap">
                {item.content}
              </pre>
            </div>
          )}
          {item.url && (
            <div>
              <p className="text-xs text-muted-foreground mb-1">URL:</p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-building hover:underline break-all"
              >
                {item.url}
              </a>
            </div>
          )}
          {item.why && (
            <div>
              <p className="text-xs text-muted-foreground mb-1">Why:</p>
              <p className="text-xs text-foreground">{item.why}</p>
            </div>
          )}
          {item.rejection_reason && (
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                Rejection reason:
              </p>
              <p className="text-xs text-cost">{item.rejection_reason}</p>
            </div>
          )}
          {onAction && (
            <div className="flex gap-2 pt-1">
              <Button
                size="sm"
                variant="outline"
                className="text-xs border-revenue/30 text-revenue hover:bg-revenue/10"
                onClick={(e) => {
                  e.stopPropagation();
                  onAction(item.id, "done");
                }}
              >
                Done
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="text-xs border-cost/30 text-cost hover:bg-cost/10"
                onClick={(e) => {
                  e.stopPropagation();
                  onAction(item.id, "rejected");
                }}
              >
                Reject
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function QueueList({
  pending,
  done,
  rejected,
}: {
  pending: QueueItem[];
  done: QueueItem[];
  rejected: QueueItem[];
}) {
  const [items, setItems] = useState({ pending, done, rejected });

  async function handleAction(id: string, status: string) {
    const res = await fetch(`/api/queue/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const allItems = [...items.pending, ...items.done, ...items.rejected];
      const updated = allItems.map((item) =>
        item.id === id
          ? { ...item, status: status as QueueItem["status"], resolved_at: new Date().toISOString() }
          : item
      );
      setItems({
        pending: updated.filter(
          (i) => i.status === "pending" || i.status === "approved"
        ),
        done: updated.filter((i) => i.status === "done"),
        rejected: updated.filter((i) => i.status === "rejected"),
      });
    }
  }

  return (
    <div className="space-y-6">
      {/* Pending */}
      <div>
        <h2 className="text-sm font-medium text-muted-foreground mb-3">
          Pending ({items.pending.length})
        </h2>
        {items.pending.length === 0 ? (
          <div className="border border-surface-border rounded-lg p-6 text-center text-muted-foreground text-sm">
            No pending actions. Queue is clear.
          </div>
        ) : (
          <div className="space-y-2">
            {items.pending.map((item) => (
              <QueueCard key={item.id} item={item} onAction={handleAction} />
            ))}
          </div>
        )}
      </div>

      {/* Done */}
      {items.done.length > 0 && (
        <Collapsible>
          <CollapsibleTrigger className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Done ({items.done.length}) ▾
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3 space-y-2">
            {items.done.map((item) => (
              <div key={item.id} className="opacity-60">
                <QueueCard item={item} />
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>
      )}

      {/* Rejected */}
      {items.rejected.length > 0 && (
        <Collapsible>
          <CollapsibleTrigger className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Rejected ({items.rejected.length}) ▾
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3 space-y-2">
            {items.rejected.map((item) => (
              <div key={item.id} className="opacity-60">
                <QueueCard item={item} />
              </div>
            ))}
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
}
