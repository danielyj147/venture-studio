import { getQueue } from "@/lib/data";
import { QueueList } from "./queue-list";

export const dynamic = "force-dynamic";

export default async function QueuePage() {
  const items = await getQueue();

  const pending = items.filter(
    (i) => i.status === "pending" || i.status === "approved"
  );
  const done = items.filter((i) => i.status === "done");
  const rejected = items.filter((i) => i.status === "rejected");

  return (
    <div className="max-w-4xl">
      <h1 className="text-lg font-semibold mb-6">Action Queue</h1>
      <QueueList pending={pending} done={done} rejected={rejected} />
    </div>
  );
}
