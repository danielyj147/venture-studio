import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";

const ROOT = process.env.DATA_ROOT || path.resolve(process.cwd(), "..");
const QUEUE_PATH = path.join(ROOT, "data/queue.json");

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { status, rejection_reason } = body;

  const raw = await fs.readFile(QUEUE_PATH, "utf-8");
  const queue = JSON.parse(raw);

  const item = queue.items.find((i: { id: string }) => i.id === id);
  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  item.status = status;
  item.resolved_at = new Date().toISOString();
  if (rejection_reason) {
    item.rejection_reason = rejection_reason;
  }
  queue.updated_at = new Date().toISOString();

  await fs.writeFile(QUEUE_PATH, JSON.stringify(queue, null, 2));

  return NextResponse.json({ ok: true, item });
}
